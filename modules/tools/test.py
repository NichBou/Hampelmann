import board
from NeoPixelTools import NeoPixelManager
from time import sleep

manager = NeoPixelManager(board.D18, 180)
manager.fill_solid_color((255, 0, 0))
manager.pixels.show()


sleep(10)
