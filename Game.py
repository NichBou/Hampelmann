import json
import board
import threading
from modules.tools.NeoPixelTools import NeoPixelManager

# Might change
NEOPIXEL_PIN = board.D18
MCP_CLK_PIN = board.SPI0_CLK

class Game:
    def __init__(self):
        self.config = self.read_config()
        self.colors = self.read_colors()

        self.NeopixelManager = NeoPixelManager()

    def show_async(func):
        t = threading.Thread(target=func, daemon=True)
        t.start()
        return t

    def read_config(self):
        with open('game.conf', 'r') as f:
            return json.loads(f.readlines())
    
    def read_colors(self):
        with open("colors.json") as f:
            return json.loads(f.readlines())

    

