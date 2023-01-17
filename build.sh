#!/bin/sh

# Install Python Dependencies
pip install rpi_ws281x
pip install adafruit-circuitpython-mcp3xxx


# Recompile all files
sudo python3 -m compileall
