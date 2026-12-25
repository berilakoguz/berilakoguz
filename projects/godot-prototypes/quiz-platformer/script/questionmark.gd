extends Area2D

@onready var main = get_tree().get_current_scene()
var error


func _ready():
	pass 


# warning-ignore:unused_argument
func _on_questionmark_body_entered(body):
	main.score += 1
	main.get_node("gösterge").update_score(main.score)
	
	$AnimationPlayer . play("hit")
	
	pass # Replace with function body.


# warning-ignore:unused_argument
func _on_AnimationPlayer_animation_finished(anim_name):
	queue_free()
