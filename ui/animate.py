import os
import pygame

class animateMe(pygame.sprite.Sprite):

    def __init__(self, x_pos, y_pos, width, height, image):
        """
        Animated sprite object.

        Args:
            position: x, y coordinate on the screen to place the AnimatedSprite.
            images: Images to use in the animation.
        """
        super(animateMe, self).__init__()


        self.rect = pygame.Rect((x_pos,y_pos), (width,height))
        self.position = (x_pos,y_pos)
        self.size = (width,height)
        self.x_pos = x_pos
        self.y_pos = y_pos
        self.width = width
        self.height = height
        self.image = image

        self.current_x_pos = x_pos
        self.current_y_pos = y_pos
        self.current_width = width
        self.current_height = height

        self.currentDir = "grow"

        self.animation_frames = 1
        self.current_frame = 0

        self.maxGrowth = 20
        self.growth = 1
  
    def update_frame_dependent(self):
        """
        Updates the image of Sprite every 6 frame (approximately every 0.1 second if frame rate is 60).
        """
        self.current_frame += 1
        if self.current_frame >= self.animation_frames:
            self.current_frame = 0

            if self.currentDir == "grow":
                self.current_y_pos -= self.growth
                self.current_width += self.growth
                self.current_height += self.growth
            else:
                self.current_y_pos += self.growth
                self.current_width -= self.growth
                self.current_height -= self.growth 
            
            self.rect = pygame.Rect((self.current_x_pos,self.current_y_pos), (self.current_width,self.current_height)) 

            if self.current_width == (self.width + self.maxGrowth):
                self.currentDir = "shrink"
            elif self.current_width == self.width:
                self.currentDir = "grow"
            
        self.rect.move_ip(pygame.math.Vector2(0, 0))

    def update(self, dt):
        """This is the method that's being called when 'all_sprites.update(dt)' is called."""
        # Switch between the two update methods by commenting/uncommenting.
        self.update_frame_dependent()
