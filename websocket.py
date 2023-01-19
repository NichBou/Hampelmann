from tornado.options import options, define, parse_command_line
import tornado.httpserver
import tornado.ioloop
import tornado.web
import tornado.wsgi
import tornado.websocket
import json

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

    def check_origin(self, origin):
        return True
    
    def open(self):
        # clients must be accessed through class object!!!
        MyWebSocket.clients.append(self)
        print ("\nWebSocket opened")

    def on_message(self, message):
        print ("msg recevied", message)
        msg = json.loads(message) # todo: safety?

        if msg["event"] == "activateLamp":
            lampID = msg["data"]["lampId"]
            newmsg = {"event" : "testConfirm","data" : {"lampId" : lampID}}
            parsed = json.dumps(newmsg)
            
            # send other clients this message
            for c in MyWebSocket.clients:
                c.write_message(parsed)
        if msg["event"] == "callForStart":
            
            newmsg = {"event" : "confirmStart"}
            parsed = json.dumps(newmsg)
            
            # send other clients this message
            for c in MyWebSocket.clients:
                c.write_message(parsed)

    def on_close(self):
        print ("WebSocket closed")
        # clients must be accessed through class object!!!
        MyWebSocket.clients.remove(self)

def main():
    tornado_app = tornado.web.Application([
      ('/', HelloHandler),
      ('/websocket', MyWebSocket),
      ('/client.js', clientJS),
      ])
    server = tornado.httpserver.HTTPServer(tornado_app)
    server.listen(options.port)
    tornado.ioloop.IOLoop.instance().start()

if __name__ == "__main__":
    main()