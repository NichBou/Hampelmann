import busio
import board
import digitalio
import adafruit_mcp3xxx.mcp3008 as mcp
from adafruit_mcp3xxx.analog_in import AnalogIn
from time import sleep

class MCP3008Manager:
    def __init__(self):
        spi = busio.SPI(board.SCLK, MISO=board.MISO, MOSI=board.MOSI)
        cs0 = digitalio.DigitalInOut(board.D20)
        cs1 = digitalio.DigitalInOut(board.CE1)

        mcp1 = mcp.MCP3008(spi_bus=spi, cs=cs0)
        mcp2 = mcp.MCP3008(spi_bus=spi, cs=cs1)

        self.channels = [
            AnalogIn(mcp=mcp1, positive_pin=mcp.P0),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P1),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P2),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P3),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P4),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P5),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P6),
            AnalogIn(mcp=mcp1, positive_pin=mcp.P7),

            AnalogIn(mcp=mcp2, positive_pin=mcp.P0),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P1),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P2),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P3),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P4),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P5),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P6),
            AnalogIn(mcp=mcp2, positive_pin=mcp.P7)
        ]
    
    def read_value(self, i):
        return self.channels[i].value
