extends CanvasLayer
@onready var main = get_tree().get_current_scene()
var error




# Called when the node enters the scene tree for the first time.
func _ready():
	pass # Replace with function body.


# Called every frame. 'delta' is the elapsed time since the previous frame.
#func _process(delta):
#	pass


func _on_Button_pressed():
	error=get_tree().change_scene_to_file("res://scene/world4.tscn")
	pass # Replace with function body.


func _on_Button4_pressed():
	error=get_tree().change_scene_to_file("res://scene/world3.tscn")
	pass # Replace with function body.


func _on_Button2_pressed():
	error=get_tree().change_scene_to_file("res://scene/world3.tscn")
	pass # Replace with function body.


func _on_Button3_pressed():
	error=get_tree().change_scene_to_file("res://scene/world3.tscn")
	pass # Replace with function body.
