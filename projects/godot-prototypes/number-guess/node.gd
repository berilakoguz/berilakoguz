extends Node
var random_number = 0
var guess_count = 0
# Called when the node enters the scene tree for the first time.
func _ready() -> void:
	random_number = randi() % 100 + 1  # 1 ile 100 arasında rastgele sayı üret
	
func _on_button_pressed() -> void:
	var guess = int(get_node("LineEdit").text)
	guess_count += 1
	if guess < random_number:
		get_node("Label").text = "Daha büyük bir sayı dene!"
	elif guess > random_number:
		get_node("Label").text = "Daha küçük bir sayı dene!"
	else:
		get_node("Label").text = "Tebrikler! Sayıyı %d tahminde buldun." % guess_count
