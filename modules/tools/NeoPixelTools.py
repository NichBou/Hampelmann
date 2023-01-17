import neopixel

LED_PER_RING = 12

class NeoPixelManager:
    def __init__(self, pin, led_count):
        self.led_count = led_count
        self.pixels = neopixel.NeoPixel(pin=pin, n=led_count, pixel_order=neopixel.RGB, auto_write=False)

    def light_ring_solid_color(self, index, color):
        for offset in range(LED_PER_RING):
            self.pixels[index + offset] = color
        
        self.pixels.show()

    def fill_solid_color(self, color):
        self.pixels.fill(color)

    def clean_up(self):
        self.pixels.deinit()
    
    def __del__(self):
        self.clean_up()
