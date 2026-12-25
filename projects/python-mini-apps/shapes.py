import pygame

pygame.init()

genıslık=600
yukseklık=600
screen=pygame.display.set_mode((genıslık,yukseklık))

Beyaz=(255,255,255)
Kırmızı=(255,0,0)
mavi=(0,0,255)
Sarı=(255,255,0)


pygame.draw.line(screen,Kırmızı,(0,0),(150,150),5)
pygame.draw.line(screen,mavi,(150,150),(255,255),5)
pygame.draw.circle(screen,Beyaz,(255,255),50,5)
pygame.draw.circle(screen,Sarı,(400,400),50,0)
pygame.draw.rect(screen,mavi,(250,250,250,200),0)

durum=True
while durum:
    for event in pygame.event.get():
        if event.type== pygame.QUIT:
            durum =False
    pygame.display.update()
