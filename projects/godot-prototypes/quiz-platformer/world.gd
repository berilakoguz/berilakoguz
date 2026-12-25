extends Node


var score = 0



# Called when the node enters the scene tree for the first time.
func _ready():
	$"gösterge".show_message(get_tree().get_current_scene().get_name())
