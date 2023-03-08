class Showcase {

    constructor({canvas}) {
        this.c = canvas;
        this.ctx = this.c.getContext("2d");
        this.width = this.c.width;
        this.height = this.c.height;

        this.settings = {
            size : "full"
        };

        this.LAMPS = {
            1 : {
                xPos : 177,
                yPos : 350,
                time : 0,
                state : 1
            },
            2 : {
                xPos : 95,
                yPos : 290,
                time : 0,
                state : 1
            },
            3 : {
                xPos : 192,
                yPos : 280,
                time : 0,
                state : 1
            },
            4 : {
                xPos : 128,
                yPos : 226,
                time : 0,
                state : 1
            },
            5 : {
                xPos : 256,
                yPos : 222,
                time : 0,
                state : 1
            },
            6 : {
                xPos : 30,
                yPos : 175,
                time : 0,
                state : 1
            },
            7 : {
                xPos : 140,
                yPos : 165,
                time : 0,
                state : 1
            },
            8 : {
                xPos : 197,
                yPos : 185,
                time : 0,
                state : 1
            },
            9 : {
                xPos : 33,
                yPos : 100,
                time : 0,
                state : 1
            },
            10 : {
                xPos : 250,
                yPos : 125,
                time : 0,
                state : 1
            },
            11 : {
                xPos : 90,
                yPos : 70,
                time : 0,
                state : 1
            },
            12 : {
                xPos : 3,
                yPos : 16,
                time : 0,
                state : 1
            },
            13 : {
                xPos : 120,
                yPos : 5,
                time : 0,
                state : 1
            },
            14 : {
                xPos : 205,
                yPos : 18,
                time : 0,
                state : 1
            },
            15 : {
                xPos : 258,
                yPos : 60,
                time : 0,
                state : 1
            },
        }

        this.GAMEAREA = {
            full : {
                image : new_img("img/model/full.png"),
                lamps : ["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15"]
            },
            low : {
                image : new_img("img/model/low.png"),
                lamps : ["1","2","3","4","5"]
            },
            mid : {
                image : new_img("img/model/mid.png"),
                lamps : ["6","7","8","9","10"]
            },
            high : {
                image : new_img("img/model/high.png"),
                lamps : ["11","12","13","14","15"]
            }
        }
        
        this.LAMPS_STATE = {
            0 :  new_img("img/model/lampe_0.png"),
            1 :  new_img("img/model/lampe_1.png"),
            2 :  new_img("img/model/lampe_2.png"),
            3 :  new_img("img/model/lampe_3.png"),
            4 :  new_img("img/model/lampe_4.png"),
            5 :  new_img("img/model/lampe_5.png"),
        }
        console.log(this);
    }

    change_area(size) {
        this.settings.size = size;
        
        for(var i=0; i < this.GAMEAREA[this.settings.size].lamps.length; i++) {
            this.LAMPS[this.GAMEAREA[this.settings.size].lamps[i]].time = new Date();
            this.LAMPS[this.GAMEAREA[this.settings.size].lamps[i]].state = Math.floor(Math.random() * (5 - 0 + 1) + 0);
        }
    }

    draw() {
        this.ctx.clearRect(0,0,this.width, this.height);
    
        this.draw_base();
        
        this.draw_lamps();
    }

    
    draw_base() {
        this.ctx.drawImage(this.GAMEAREA[this.settings.size].image,0,0,this.width,this.height);
    }

    draw_lamps() {
        for(var i=0; i < this.GAMEAREA[this.settings.size].lamps.length; i++) {
            this.calc_lamp_state(this.GAMEAREA[this.settings.size].lamps[i]);

            var lampImg = this.LAMPS_STATE[this.LAMPS[this.GAMEAREA[this.settings.size].lamps[i]].state];
            var xPos = this.LAMPS[this.GAMEAREA[this.settings.size].lamps[i]].xPos;
            var yPos = this.LAMPS[this.GAMEAREA[this.settings.size].lamps[i]].yPos;

            this.ctx.drawImage(lampImg,xPos,yPos,30,30);
        }
    }

    calc_lamp_state(lampNr) {
        var endTime = new Date();
        var timeDiff = endTime - this.LAMPS[lampNr].time;

        if(timeDiff >= 200) {
            if(this.LAMPS[lampNr].state < 5) {
                this.LAMPS[lampNr].state ++;
            }
            else {
                this.LAMPS[lampNr].state = 0; 
            }
            this.LAMPS[lampNr].time = new Date();
        }
    }
}