import board
from modules.tools.NeoPixelTools import NeoPixelManager
from modules.tools.MCP3008Tools import MCP3008Manager
from random import randint
from time import time

class Game:
    def __init__(self):
        self.neopixel_manager = NeoPixelManager()
        self.mcp_manager = MCP3008Manager()
        
        self.start_game()
        
        
        self.neopixel_manager.pixels.deinit()

    def start_game(self):
        self.neopixel_manager.play_start_animation()
        
        pos = -1
        start_time = time()
        
        while start_time + 60 > time():
            pos = randint(0, 14)
            
            self.neopixel_manager.light_single_ring(pos)
            
            while self.mcp_manager.read_value(pos) > 4000:
                pass
            
        
        print("Erreichte Punkte: " + str(points))
        
        self.neopixel_manager.play_end_animation()
    
    
    def game_thread(self, running, result):
        pos = -1
        prev_pos = -1
        points = 0
        while running.is_set():
            while pos == prev_pos:
                pos = randint(0, 14)
            
            self.neopixel_manager.light_single_ring(pos)
            while self.mcp_manager.read_value(pos) <= 0:
                print(f"vorher {self.mcp_manager.read_value(pos)}")
            
            
            print(f"sensor {self.mcp_manager.read_value(pos)}")
            
            while self.mcp_manager.read_value(pos) > 4000:
                if not running.is_set():
                    return 
            points += 1
            prev_pos = pos
        result[0] = points
    
    def read_config(self):
        with open('game.conf', 'r') as f:
            return json.loads(f.readlines())
    
    def read_colors(self):
        with open("colors.json") as f:
            return json.loads(f.readlines())
    
    def start_webserver(self):
        Thread(target=websocket.start, args=(self,), daemon=True).start()
        #websocket.start(self)

if __name__ == "__main__":
    game = Game()
