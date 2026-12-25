import tkinter as tk
from tkinter import messagebox
import random

# İngilizce kelimeler ve Türkçe karşılıkları
dictionary = {
    "apple": "Elma",
    "banana": "Muz",
    "elephant": "Fil",
    "ocean": "Okyanus",
    "guitar": "Gitar",
    "car": "Araba",
    "book": "Kitap",
    "computer": "Bilgisayar",
    "house": "Ev",
    "dog": "Köpek"
}

# Rastgele bir kelime seçme
word, correct_translation = random.choice(list(dictionary.items()))
options = list(dictionary.values())
random.shuffle(options)

# Cevabı kontrol etme fonksiyonu
def check_answer():
    selected_option = var.get()
    if selected_option == correct_translation:
        messagebox.showinfo("Doğru!", "Tebrikler! Doğru cevabı buldunuz.")
    else:
        messagebox.showerror("Yanlış!", f"Yanlış cevap. Doğru cevap '{correct_translation}' idi.")
    next_word()

# Yeni kelime seçme fonksiyonu
def next_word():
    global word, correct_translation, options
    word, correct_translation = random.choice(list(dictionary.items()))
    options = list(dictionary.values())
    random.shuffle(options)
    label.config(text=word)
    for i, option in enumerate(options):
        radio_buttons[i].config(text=option, value=option)

# Tkinter Arayüzü
root = tk.Tk()
root.title("Kelime Öğrenme Oyunu")

label = tk.Label(root, text=word, font=("Arial", 12))
label.pack(pady=10)

var = tk.StringVar()
radio_buttons = []
for option in options:
    rb = tk.Radiobutton(root, text=option, variable=var, value=option, font=("Arial", 12))
    rb.pack()
    radio_buttons.append(rb)

submit_button = tk.Button(root, text="Gönder", command=check_answer)
submit_button.pack(pady=5)

next_button = tk.Button(root, text="Yeni Kelime", command=next_word)
next_button.pack(pady=5)

root.mainloop()
