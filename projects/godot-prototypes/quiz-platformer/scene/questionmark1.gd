extends Area2D

@onready var main = get_tree().get_current_scene()
var error



# Called when the node enters the scene tree for the first time.
func _ready():
	pass # Replace with function body.


# Called every frame. 'delta' is the elapsed time since the previous frame.
#func _process(delta):
#	pass


func _on_questionmark_body_entered(body):
	$AnimationPlayer . play("hit")
	if body.name == 'player':
		error=get_tree().change_scene_to_file("res://scene/soru 1.tscn")
	pass # Replace with function body.


func _on_AnimationPlayer_animation_finished(anim_name):
	queue_free()

	pass # Replace with function body.
