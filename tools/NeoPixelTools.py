import json

def read_config():
    with open('NeoPixel.conf.json', 'r') as f:
        conf = json.loads(f.readlines())
        return conf

