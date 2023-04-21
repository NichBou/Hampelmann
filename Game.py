TESTING = False

import json
# import board
from threading import Thread, Event
# from modules.tools.NeoPixelTools import NeoPixelManager
# from modules.tools.MCP3008Tools import MCP3008Manager
import websocket
from random import randint, choice, shuffle
from time import sleep, time
import asyncio

class Game:
    
    def __init__(self):
        # self.config = self.read_config() 
        # #self.colors = self.read_colors()
        
        # self.game_is_running = False
        # self.sensor_array = []
        # self.remaining_sensors = []

        # self.neopixel_manager = NeoPixelManager()
        # self.mcp_manager = MCP3008Manager()
        
        self.start_webserver()
        
        input("Drücke [ENTER] um das Spiel zu stoppen!")
        
        websocket.stop()
        
        # Deinitialize Neopixel object once its finished to prevent memory leak
        self.neopixel_manager.pixels.deinit()
        
    def subscribe_to_score(self, func):
        self.score_sub = func

    def start_game(self, size, username, length, web_instance):
        if self.game_is_running:
            return
        
        self.game_is_running = True
        
        # Create array to get scored points from game_thread
        result = [0]
        
        # Create and set game running flag
        running = Event()
        running.set()
        
        # Start game in seperate thread
        t = Thread(target=self.game_thread, args=(running,result,size,web_instance,))
        t.start()
        
        # Wait until game is over
        sleep(int(length) / 1000)
        
        # Clear running flag once the game is finished
        running.clear()
        
        # Wait for game thread to finish
        t.join()
        
        print("Erreichte Punkte: " + str(result[0]))
        
        self.neopixel_manager.play_end_animation()
        
        self.game_is_running = False
        
        # save achieved score to scoreboard
        
        with open("scoreboard.json", "r") as infile:
            data = infile.read().rstrip()
            if (data == ""): data = "[]"
            json_array = json.loads(data)
        
        json_array.append({"username": username, "score": result[0], "size": size, "length": int(length)})
        
        with open("scoreboard.json", "w") as outfile:
            json.dump(json_array, outfile)
        
    
    def game_thread(self, running, result, size, web_instance):
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        
        pos = -1
        prev_pos = -1
        points = 0
        
        self.sensor_array = self.get_sensors_by_size(size)
        self.remaining_sensors = list(self.sensor_array)
        
        pos = self.choose_new_pos(pos)
        
        sensor_is_activated = False
        
        # While there is still time left, run the game
        while running.is_set():
            sensor_is_activated = self.mcp_manager.read_value(pos) < 10000
            
            if (sensor_is_activated):
                sensor_is_activated = False
                points += 1
                web_instance.send_score(points)
                
                #prev_pos = pos
                pos = self.choose_new_pos(pos)
        
        # Return the scored points via result array
        result[0] = points
    
    def choose_new_pos(self, pos):
        prev_pos = pos
        
        # Refill sensor list if  it runs out 
        if len(self.remaining_sensors) < 1:
            self.remaining_sensors = list(self.sensor_array)
        
        while pos == prev_pos:
            pos = choice(self.remaining_sensors)
        
        self.remaining_sensors.remove(pos)
        
        self.neopixel_manager.light_single_ring(pos)
        
        return pos
        
    def get_sensors_by_size(self, size):
        if size == "full":
            sensors = range(15)
            return self.duplicate_elements_by_amount(sensors, 4)
        else:
            sensors = self.config[size]
            return self.duplicate_elements_by_amount(sensors, 4)
    
    def duplicate_elements_by_amount(self, ls, amount):
        # [1, 2, 3] => [1, 1, 2, 2, 3, 3]
        test = [val for val in ls for _ in range(amount)]
        print("Vor: " + str(test))
        shuffle(test)
        print("Nach: " + str(test))
        return test

    def read_config(self):
        with open('game.conf', 'r') as f:
            return json.loads(' '.join(f.readlines()))
    
    def start_webserver(self):
        # Start webserver in demon thread and give istance of self as argument to communicate
        Thread(target=websocket.start, args=(self,), daemon=True).start()
    
    def ready_up(self):
        self.neopixel_manager.play_start_animation()

if __name__ == "__main__":
    game = Game()
