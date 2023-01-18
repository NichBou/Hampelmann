import os
import random
import pygame
from pygame import mixer
import pygame_gui
from animate import animateMe
import gif
from inputbox import InputBox
from pygame_gui.core import ObjectID
from pygame_gui.elements import UIButton
import cv2


def main():

    mixer.init()
    mixer.music.load('data/music/bg_music.wav')
    mixer.music.set_volume(0.6)
    mixer.music.play(loops=-1)
    #defines display-settings
    SIZE = WIDTH, HEIGHT = 1920, 1080
    screen = pygame.display.set_mode((SIZE))
    BACKGROUND_COLOR = pygame.Color(114,180,211,255)
    FPS = 30
    pygame.display.set_caption('Quick Start')
    window_surface = pygame.display.set_mode((WIDTH, HEIGHT))
    background = pygame.Surface((WIDTH, HEIGHT))
    background.fill(BACKGROUND_COLOR)
    manager = pygame_gui.UIManager((WIDTH, HEIGHT), 'theme.json')


    #creates GUI elements
    header = animateMe(160,60,1600,250, pygame.image.load('data/img/1.png'))
    header_sprites = pygame.sprite.Group(header)

    username_input = InputBox(WIDTH/2 - 150, HEIGHT/2 - 80, 300, 50, pygame.Color(0,0,0,255), pygame.Color(140,140,140,255), pygame.font.Font(None, 60))
    
    startgame_btn = UIButton(relative_rect=pygame.Rect((WIDTH / 2 - 140, HEIGHT/2 + 50), (-1, -1)),
                            text='Start Game',
                            manager=manager,
                            object_id=ObjectID(class_id='@friendly_buttons',
                                                object_id='#hello_button'))
    
    username_txt = pygame.font.Font('data/fonts/KiTestRings-Regular.ttf', 40).render("Username:", True, pygame.Color(255,255,255,255))

    video = cv2.VideoCapture('data/animations/gruselig/gruselig.mov')
    success, video_image = video.read()
    repeatvideocd = 0
    randomintervall = random.randint(120, 300)
    videostart = False


    #makes sure fps is locked to 60 fps
    clock = pygame.time.Clock()
    is_running = True

    while is_running:

        time_delta = clock.tick(FPS)/1000.0

        for event in pygame.event.get():
            if event.type == pygame.KEYDOWN and event.key == pygame.K_ESCAPE or event.type == pygame.QUIT:
                is_running = False

            username_input.handle_event(event)

            if event.type == pygame_gui.UI_BUTTON_PRESSED:
                if event.ui_element == startgame_btn:
                    print('Hello World!')

            manager.process_events(event)

        
        screen.fill(BACKGROUND_COLOR)
        screen.blit(username_txt, (WIDTH/2 - 85, HEIGHT/2 - 125))

        manager.update(time_delta)
        header_sprites.update(time_delta)
        header_sprites.draw(screen)
        manager.draw_ui(window_surface)
        username_input.draw(screen)

        if not repeatvideocd == randomintervall and videostart == False:
            repeatvideocd += 1
        elif repeatvideocd == randomintervall and videostart == False:
            videostart = True

        if videostart == True:
            success, video_image = video.read()
            if success:
                video_surf = pygame.image.frombuffer(video_image.tobytes(), video_image.shape[1::-1], "BGR")
                screen.blit(video_surf, (1670, 300))
            else:
                videostart = False 
                video = cv2.VideoCapture('data/animations/gruselig/gruselig.mov')
                randomintervall = random.randint(120, 300)
                repeatvideocd = 0
        
            


        pygame.display.update()


if __name__ == '__main__':
    main()