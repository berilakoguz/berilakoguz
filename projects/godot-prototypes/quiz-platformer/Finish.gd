extends Area2D

@onready var main = get_tree().get_current_scene()
var error



func _ready():
	pass 



func _on_Finish_body_entered(body):
	if body.name == 'player':
		if main.score == 5:
			$AnimationPlayer . play("finish")
		else:
			$AnimationPlayer.play('fail')

  


func _on_AnimationPlayer_animation_finished(_anim_name):
	if main.score ==5:
		queue_free()
		if main.name == 'Level 1':
			error=get_tree().change_scene_to_file("res://scene/soru 1.tscn")
		if main.name == 'Level 2':
			error=get_tree().change_scene_to_file("res://scene/soru2.tscn")
		if main.name == 'Level 3':
			error=get_tree().change_scene_to_file("res://scene/soru3.tscn")
		if main.name == 'Level 4':
			error=get_tree().change_scene_to_file("res://scene/soru4.tscn")
	pass
