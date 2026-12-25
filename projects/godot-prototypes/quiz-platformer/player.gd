extends CharacterBody2D
var move


func _ready():
	pass 



func _process(delta):
	var vel:Vector2 = Vector2()
	if Input . is_action_pressed("ui_right"):
		vel.x = 1
	if Input . is_action_pressed("ui_left"):
		vel.x = -1
	if Input . is_action_pressed("ui_down"):
		vel.y = 1
	if Input . is_action_pressed("ui_up"):
		vel.y = -1
	
	print(delta)
	var motion = vel * 250 * delta
	move=move_and_collide(motion)
