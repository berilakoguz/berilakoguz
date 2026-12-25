extends CanvasLayer


func _ready():
	pass


func show_message(text):
	$msg . text = text
	$msg . show()
	$Timer . start()

func update_score(score):
	$scoreLabel.text = str(score)



func _on_Timer_timeout():
	$msg.hide()
