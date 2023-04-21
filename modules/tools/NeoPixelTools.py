import neopixel
import board
from time import sleep
import colorsys

LED_COUNT = 12 * 15

def hsv2rgb(h,s,v):
    return tuple(round(i * 255) for i in colorsys.hsv_to_rgb(h / 100,s / 100,v / 100))

class NeoPixelManager:
    def __init__(self):
        self.pixels = neopixel.NeoPixel(pin=board.D18, n=LED_COUNT, pixel_order=neopixel.GRB, auto_write=False)
        self.current_hue = 0;

    def light_single_ring(self, index):
        self.clear()

        for offset in range(12):
            self.pixels[index*12 + offset] = hsv2rgb(self.current_hue, 100, 100)
        
        self.current_hue = (self.current_hue + 15) % 100
        
        self.pixels.show()

    def clear(self):
        self.fill_solid_color((0, 0, 0))

    def fill_solid_color(self, color):
        self.pixels.fill(color)
        self.pixels.show()
    
    def play_start_animation(self):
        for i in range(2):
            self.fill_solid_color((255, 0, 0))
            sleep(0.5)
            self.fill_solid_color((0, 0, 0))
            sleep(0.5)
        self.fill_solid_color((0, 255, 0))
        sleep(0.5)
        self.fill_solid_color((0, 0, 0))
        sleep(0.5)
    
    def play_end_animation(self):
        for i in range(5):
            self.fill_solid_color((255, 0, 0))
            sleep(0.5)
            self.fill_solid_color((0, 0, 0))
            sleep(0.5)
