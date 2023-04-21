from tornado.options import options, define, parse_command_line
import tornado.httpserver
import tornado.ioloop
import tornado.web
import tornado.wsgi
import tornado.websocket
import json
import asyncio

define('port', type=int, default=8888)

class HelloHandler(tornado.web.RequestHandler):
    def get(self):
        self.render("client.html")

class clientJS(tornado.web.RequestHandler):
    def get(self):
        f = open("client.js","r")
        self.write(f.read())
        f.close()

class MyWebSocket(tornado.websocket.WebSocketHandler):
    clients = []
    
    def initialize(self, game_instance):
        self.game_instance = game_instance

    def check_origin(self, origin):
        return True
    
    def open(self):
        # clients must be accessed through class object!!!
        MyWebSocket.clients.append(self)
        print ("\nWebSocket opened")

    def on_message(self, message):
        msg = json.loads(message)
        
        print(message)
        
        # (and msg["data"] == 2) works but is not a fix for the weird front end behaviour
        if msg["event"] == "readyUp" and msg["data"] == 2:
            self.game_instance.ready_up()
        
        if msg["event"] == "callForStart":
            self.send_event_data('{"event": "confirmStart"}')
            
        elif msg["event"] == "startGame":
            self.game_instance.start_game(msg["data"]["gamearea"], msg["data"]["username"], msg["data"]["length"], self)
        
        if (msg["event"] == "newClient"):
            with open("scoreboard.json", "r") as infile:
                data = infile.read().rstrip()
                if (data == ""): data = "[]"
            self.send_event_data('{"event": "rankingData", "data": ' + str(data) + '}')
    
    def send_event_data(self, data):
        for c in MyWebSocket.clients:
            c.write_message(data)
    
    def send_score(self, score):
        self.send_event_data('{"event": "updateScore", "data": ' + str(score) + '}')

    def on_close(self):
        print ("WebSocket closed")
        # clients must be accessed through class object!!!
        MyWebSocket.clients.remove(self)

def start(instance):
    tornado_app = tornado.web.Application([
      ('/', HelloHandler),
      ('/websocket', MyWebSocket, dict(game_instance=instance)),
      ('/client.js', clientJS),
      ])
    
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    
    server = tornado.httpserver.HTTPServer(tornado_app)
    server.listen(options.port)
    tornado.ioloop.IOLoop.instance().start()

def stop():
    tornado.ioloop.IOLoop.instance().stop()
