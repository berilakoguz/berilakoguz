extends Node2D
var error

# Declare member variables here. Examples:
# var a = 2
# var b = "text"


# Called when the node enters the scene tree for the first time.
func _ready():
	Reset_Timer()
	pass # Replace with function body.


# Called every frame. 'delta' is the elapsed time since the previous frame.
#func _process(delta):
#	pass
var seconds=0
var minutes=0
var Dseconds=35
var Dminutes=0

func _on_Timer_timeout():
	if seconds==0:
		if minutes>0:
			minutes-=1
			seconds=60
	seconds-=1
	
	
	$Label.text=String(minutes)+":"+String(seconds)
	if minutes + seconds==0:
		error=get_tree().change_scene_to_file("res://scene/world4.tscn")
	pass # Replace with function body.
func Reset_Timer():
	seconds=Dseconds
	minutes=Dminutes
