from tkinter import *
from tkinter import Canvas, Frame, Label, StringVar, OptionMenu
import tkcalendar
from tkcalendar import DateEntry

def gonder():
    pass
    return
master= Tk()
canvas=Canvas(master,height=1080,width=2000)
canvas.pack()
frame_ust = Frame(master, bg="#add8e6")

frame_ust.place(relx=0.1, rely=0.1, relwidth=0.8, relheight=0.1)

frame_alt_sol = Frame(master, bg="#add8e6")

frame_alt_sol.place(relx=0.1, rely=0.21, relwidth=0.23, relheight=0.65)

frame_alt_sag = Frame(master, bg="#add8e6")

frame_alt_sag.place(relx=0.34, rely=0.21, relwidth=0.56, relheight=0.65)

hatırlatma_tipi_etiket= Label(frame_ust, bg="#add8e6",text="Hatırlatma tipi",font="verdana 30 bold")
hatırlatma_tipi_etiket.pack(padx=10,pady=10, side=LEFT)

hatırlatma_tipi_opsiyon=StringVar(frame_ust)
hatırlatma_tipi_opsiyon.set("\t")

hatırlatma_tipi_açılır_menü= OptionMenu(frame_ust,hatırlatma_tipi_opsiyon,"Doğum günü","ödeme","alışveriş","alacak")
hatırlatma_tipi_açılır_menü.pack(padx=10,pady=10,side=LEFT)

hatirlatma_tarih_secici = DateEntry(frame_ust, width=24, background="orange", foreground='black', borderwidth=2, locale="de_DE")

hatirlatma_tarih_secici._top_cal.overrideredirect(True)
hatirlatma_tarih_secici.pack(padx=10, pady=10, side=RIGHT)

hatırlatma_tarihi_etiket= Label(frame_ust, bg="#add8e6",text="Hatırlatma tarihi",font="verdana 30 bold")

hatırlatma_tarihi_etiket.pack(padx=10, pady=10,side=RIGHT)

Label(frame_alt_sol, text="Hatırlatma yöntemi", bg="#add8e6",font="verdana 30 bold").pack(padx=10, pady=10, anchor=NW)
var=IntVar()
R1 = Radiobutton(frame_alt_sol,text="Sisteme kaydet",variable=var,value=1,bg="#add8e6",font="verdana 25 bold")
R1.pack(anchor=NW,pady=5,padx=15)

R2 = Radiobutton(frame_alt_sol,text="E-posta Gönder",variable=var,value=2,bg="#add8e6",font="verdana 25 bold")
R2.pack(anchor=NW,pady=5,padx=15)
var1 = IntVar()
c1=Checkbutton(frame_alt_sol, text="Bir hafta önce",variable=var1,onvalue=1,offvalue=0,bg="#add8e6",font="verdana 20 bold")
c1.pack(anchor=NW,pady=2,padx=25)
var2 = IntVar()
c2=Checkbutton(frame_alt_sol, text="Bir gün önce",variable=var2,onvalue=1,offvalue=0,bg="#add8e6",font="verdana 20 bold")
c2.pack(anchor=NW,pady=2,padx=25)
var3 = IntVar()
c3=Checkbutton(frame_alt_sol, text="Aynı gün",variable=var3,onvalue=1,offvalue=0,bg="#add8e6",font="verdana 20 bold")
c3.pack(anchor=NW,pady=2,padx=25)

Label(frame_alt_sag, text="Hatırlatma mesajı", bg="#add8e6",font="verdana 30 bold").pack(padx=10, pady=10, anchor=NW)

metin_alanı=Text(frame_alt_sag, height=35,width=120)
metin_alanı.tag_configure("style",foreground="#bfbfbf",font=("Verdana",30,"bold"))
metin_alanı.pack()

karşılama_metni="Mesajını buraya gir..."
metin_alanı.insert(END,karşılama_metni,"style")

Gönder_Butonu= Button(frame_alt_sag,text="gönder",height=10,width=12,command=gonder)
Gönder_Butonu.pack(anchor=S)

master.mainloop()
