TESTING = True

import json
import tornado
if not TESTING:
    import board
import threading
if not TESTING:
    from modules.tools.NeoPixelTools import NeoPixelManager
if not TESTING:
    from modules.tools.MCP3008Tools import MCP3008Manager
import websocket


# D10, D12, D18 or D21
if not TESTING:
    NEOPIXEL_PIN = board.D18

    MCP_CLK_PIN = board.SCLK


class Game:
    def __init__(self):
        self.config = self.read_config()
        self.colors = self.read_colors()

        if not TESTING:
            self.NeopixelManager = NeoPixelManager(NEOPIXEL_PIN)
            self.Mcp3008Manager = MCP3008Manager(MCP_CLK_PIN)

    def show_ui(self):
        self.UIManager.start()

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
    
    def start_webserver(self):
        websocket.main()
