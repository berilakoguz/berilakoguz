extends Button


@onready var main = get_tree().get_current_scene()

# Called when the node enters the scene tree for the first time.
func _ready():
	pass # Replace with function body.


# Called every frame. 'delta' is the elapsed time since the previous frame.
#func _process(delta):
#	pass


func _on_Button3_pressed():
	main.score += 1
	main.get_node("gösterge").update_score(main.score)
	pass # Replace with function body.
