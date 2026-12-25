"""SLX engine audio, animated wheels, and progressive drift handling."""

import math
import traceback
import unreal as ue

_handle = None
_vehicle = None
_scan_delay = 0.0
_last_error = None
PACKAGE = "/Game/Elmali/SLX"


def approach(current, target, rate, dt):
    return current + (target-current)*(1-math.exp(-rate*dt))


def valid(obj):
    try:
        return obj is not None and ue.SystemLibrary.is_valid(obj)
    except (TypeError,ReferenceError):
        return False


class SLX:
    def __init__(self, pawn):
        self.pawn = pawn
        self.movement = pawn.get_component_by_class(ue.ChaosWheeledVehicleMovementComponent)
        self.root = pawn.get_component_by_class(ue.SkeletalMeshComponent)
        self.controller = pawn.get_controller()
        self.drift = 0.0
        self.drift_hold = 0.0
        self.pitch = .55
        self.skid_volume = 0.0
        self.slip_degrees = 0.0
        self.engine_rpm = 900.0
        self.engine_volume = .18
        self.rear_grip = 2.6
        self.traction_control = True
        self.audio = []
        self.wheels = []
        self.music = None
        self.music_on = True
        self.music_key_down = False
        self.shift = ue.Key()
        self.shift.import_text("LeftShift")
        self.music_key = ue.Key()
        self.music_key.import_text("M")
        # Existing sports-car physics remains active underneath the SLX body.
        for component in pawn.get_components_by_class(ue.StaticMeshComponent):
            name = component.get_name()
            if name.startswith(("Chasis_Main","Chasis_Glass")):
                component.set_visibility(False)
                component.set_hidden_in_game(True)
            if "_Wheel_" in name:
                component.attach_to_component(self.root,"None",ue.AttachmentRule.KEEP_RELATIVE,
                                               ue.AttachmentRule.KEEP_RELATIVE,
                                               ue.AttachmentRule.KEEP_RELATIVE,False)
                component.set_visibility(True,False)
                component.set_hidden_in_game(False,False)
                component.set_owner_no_see(False)
                component.set_only_owner_see(False)
                front = name.startswith("F")
                left = name.startswith(("FL","BL"))
                index = (0 if left else 1) if front else (2 if left else 3)
                self.wheels.append((component,index))
        self.root.set_visibility(False,False)
        for component in pawn.get_components_by_class(ue.SpringArmComponent):
            if component.get_name().startswith("Back"):
                component.target_arm_length = 445
                component.set_relative_location(ue.Vector(0,0,105),False,False)
                component.set_relative_rotation(ue.Rotator(0,-9,0),False,False)
            elif component.get_name().startswith("Front"):
                component.set_relative_location(ue.Vector(15,-35,116),False,False)
        try:
            for sound,volume in [("SW_SLXEngine",.18),("SW_SLXExhaust",.04),("SW_SLXTire",.001)]:
                wave = ue.load_asset(PACKAGE+"/Audio/"+sound)
                audio = ue.GameplayStatics.spawn_sound_attached(
                    wave,self.root,stop_when_attached_to_destroyed=True,
                    volume_multiplier=volume,pitch_multiplier=.55 if "Engine" in sound else 1,
                    auto_destroy=False,
                )
                if audio is None:
                    raise RuntimeError("SLX audio component could not start")
                self.audio.append(audio)
            self.music = ue.GameplayStatics.spawn_sound2d(
                pawn,ue.load_asset(PACKAGE+"/Audio/SW_ElmaliRadio"),
                volume_multiplier=.24,auto_destroy=False,
            )
        except Exception:
            self.close()
            raise
        ue.log("SLX_READY "+pawn.get_name())

    def close(self):
        for audio in [*self.audio,self.music]:
            if valid(audio):
                audio.stop()
                audio.destroy_component(audio)

    def update(self, dt):
        movement = self.movement
        speed = abs(movement.get_forward_speed())/100
        throttle = abs(movement.get_throttle_input())
        steering = movement.get_steering_input()
        velocity = self.pawn.get_velocity()
        forward = self.pawn.get_actor_forward_vector()
        right = self.pawn.get_actor_right_vector()
        longitudinal = velocity.x*forward.x+velocity.y*forward.y
        lateral = velocity.x*right.x+velocity.y*right.y
        self.slip_degrees = math.degrees(math.atan2(abs(lateral),max(150,abs(longitudinal))))
        handbrake = movement.get_handbrake_input()
        shift = valid(self.controller) and self.controller.is_input_key_down(self.shift)
        initiated = shift or handbrake
        # Grip reduces gradually, then returns smoothly after releasing the key.
        self.drift_hold = 1.15 if initiated and speed>3 else max(0,self.drift_hold-dt)
        target = 1.0 if self.drift_hold>0 and speed>3 else 0.0
        self.drift = approach(self.drift,target,6 if target else 2.8,dt)
        rear_grip = 2.6-2.1*self.drift
        if abs(rear_grip-self.rear_grip)>.015:
            for index in (2,3):
                movement.set_wheel_friction_multiplier(index,rear_grip)
            self.rear_grip = rear_grip
        traction_control = self.drift < .15
        if traction_control != self.traction_control:
            for index in (2,3):
                movement.set_traction_control_enabled(index,traction_control)
            self.traction_control = traction_control
        movement.set_max_engine_torque(275+50*self.drift)
        # A small yaw assist makes initiation controllable with a keyboard.
        if self.drift>.15 and speed>4 and abs(steering)>.10 and throttle>.1:
            yaw_rate = self.root.get_physics_angular_velocity_in_radians().z
            target_yaw = steering*1.15*min(1,speed/8)
            assist = max(-1.2,min(1.2,(target_yaw-yaw_rate)*1.6))
            self.root.add_torque_in_radians(ue.Vector(0,0,assist*self.drift),
                                          accel_change=True)
        physical_wheels = movement.wheels
        for component,index in self.wheels:
            if not valid(component):
                continue
            wheel = physical_wheels[index]
            front = index < 2
            left = index in (0,2)
            rest = ue.Vector(124.5 if front else -124.5,-73.5 if left else 73.5,17.5)
            suspension = wheel.get_suspension_axis()*(-wheel.get_suspension_offset())
            component.set_relative_location(
                rest+suspension,False,False)
            component.set_relative_rotation(
                ue.Rotator(0,wheel.get_rotation_angle(),wheel.get_steer_angle()),False,False)
        rpm = max(900,movement.get_engine_rotation_speed())
        # Neutral/low-speed throttle also raises the audible revs.
        rpm = max(rpm,900+throttle*min(1500,600+speed*60))
        self.engine_rpm = rpm
        self.pitch = approach(self.pitch,max(.50,min(3.15,rpm/1800)),10,dt)
        self.engine_volume = approach(self.engine_volume,.16+.28*throttle+.10*min(1,speed/30),8,dt)
        self.audio[0].set_pitch_multiplier(self.pitch)
        self.audio[0].set_volume_multiplier(self.engine_volume)
        self.audio[1].set_pitch_multiplier(self.pitch*.97)
        self.audio[1].set_volume_multiplier(.03+.38*throttle)
        slip = min(1,max(0,(self.slip_degrees-6)/23))
        skid = slip*min(1,speed/7)
        if handbrake and speed>4:
            skid = max(skid,.55)
        self.skid_volume = approach(self.skid_volume,skid*.50,12,dt)
        self.audio[2].set_volume_multiplier(max(.001,self.skid_volume))
        self.audio[2].set_pitch_multiplier(.88+.24*min(1,speed/25))
        music_pressed = valid(self.controller) and self.controller.was_input_key_just_pressed(self.music_key)
        if music_pressed and not self.music_key_down:
            self.music_on = not self.music_on
            if valid(self.music):
                self.music.set_volume_multiplier(.24 if self.music_on else 0)
            ue.log("SLX music "+("on" if self.music_on else "off"))
        self.music_key_down = music_pressed


def tick(dt):
    global _vehicle,_scan_delay,_last_error
    try:
        dt = min(.10,max(0,float(dt)))
        if _vehicle and (not valid(_vehicle.pawn) or not valid(_vehicle.pawn.get_controller())):
            _vehicle.close()
            _vehicle = None
        if _vehicle is None:
            _scan_delay -= dt
            if _scan_delay>0:
                return True
            _scan_delay = .25
            for pawn in ue.ObjectIterator(ue.Pawn):
                if (pawn.get_class().get_name()=="BP_DoganSLX_C" and
                        valid(pawn.get_controller()) and pawn.get_controller().get_controlled_pawn()==pawn):
                    _vehicle = SLX(pawn)
                    break
        if _vehicle:
            _vehicle.update(dt)
    except Exception as error:
        message = str(error)
        if message != _last_error:
            ue.log_error("SLX runtime "+traceback.format_exc())
            _last_error = message
    return True


def start():
    global _handle
    if _handle is None:
        _handle = ue.register_ticker_callback(tick,0.0)
        ue.log("SLX effects registered")
