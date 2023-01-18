import os
import pygame as pg
import pygame_gui
from pygame_gui.core import ObjectID
from pygame_gui.elements import UIButton


pg.init()

class InputBox:

    def __init__(self, x, y, w, h, activeColor, inactiveColor, font, text=''):
        self.rect = pg.Rect(x, y, w, h)
        self.color = inactiveColor
        self.activeColor = activeColor
        self.inactiveColor = inactiveColor
        self.text = text
        self.font = font
        self.txt_surface = font.render(text, True, self.color)
        self.active = False

    def handle_event(self, event):
        if event.type == pg.MOUSEBUTTONDOWN:
            # If the user clicked on the input_box rect.
            if self.rect.collidepoint(event.pos):
                # Toggle the active variable.
                self.active = True
                self.text = ''
                self.txt_surface = self.font.render(self.text, True, self.color)
            else:
                self.active = False
            # Change the current color of the input box.
            self.color = self.activeColor if self.active else self.inactiveColor
        if event.type == pg.KEYDOWN:
            if self.active:
                if event.key == pg.K_RETURN:
                    print(self.text)
                    self.text = ''
                elif event.key == pg.K_BACKSPACE:
                    self.text = ''
                else:
                    self.text += event.unicode
                        
                # Re-render the text.
                self.txt_surface = self.font.render(self.text, True, self.color)

                if len(self.text) > 8:
                    if self.maxInputSize() == False:
                        self.text = self.text[:-1]
                        self.txt_surface = self.font.render(self.text, True, self.color)

    def maxInputSize(self):
        if self.rect.w <= self.txt_surface.get_width():
            return False
    
    def draw(self, screen):
        # Blit the text.
        screen.blit(self.txt_surface, (self.rect.x+5, self.rect.y+5))
        # Blit the rect.
        pg.draw.rect(screen, self.color, self.rect, 2)
