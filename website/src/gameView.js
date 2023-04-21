
class Gameview {

    constructor({canvas,status,staticFrames,readyFrames}) {
        this.c = canvas;
        this.ctx = this.c.getContext("2d");
        this.width = this.c.width;
        this.height = this.c.height;
        this.timer = 0;
        this.status = status;
        this.ctx.textAlign = "center";

        this.static = {
            currentFrame : 0,
            frames : staticFrames,
            timer : 0,
            frameChange : 30
        }

        this.ready = {
            currentFrame : 3,
            frames : readyFrames,
            timer : 0,
        }

        this.live = {
            text : {
                playerName : {
                    text : "test",
                    x : this.width / 2,
                    y : this.height / 4,
                    font : "bold 100px Arial",
                    fillStyle : "white"
                },
                score : {
                    text : "0",
                    x : this.width / 2,
                    y : this.height / 2+90,
                    font : "bold 180px Arial",
                    fillStyle : "white"
                }
            }
            
            
        }

        this.draw_static();
        console.log(this);
    }

    
    set_playername(name) {
        this.live.text.playerName.text = name;
    }

    set_score(score) {
        this.live.text.score.text = score;
    }

    set_status(status) {
        this.status = status;
    }

    update() {
        switch(this.status) {
            case "static":
                this.update_static();
                break;
            case "ready":
                this.update_static();
                this.update_ready();
                break;
            case "live":
                this.update_live();
                break;
        }
    }

    update_static() {
        if(this.static.timer == this.static.frameChange) {
            if(this.static.currentFrame == Object.keys(this.static.frames).length-1) {
                this.static.currentFrame = 0;
            }
            else {
                this.static.currentFrame++;
            }
            this.static.timer = 0;
        }
        this.static.timer++;
    }

    update_ready() {
        if(this.ready.timer == 12) {
            if(this.ready.currentFrame > 1) {
                this.ready.currentFrame--;
                var msg = create_msg("readyUp",this.ready.currentFrame);
                ws_send(msg);
            }
            else {
                this.set_status("live");
                var msg = create_msg("startGame",SETTINGS);
                ws_send(msg);
                return;
            }
            this.ready.timer = 0;
        }
        this.ready.timer++;
    }


    update_live() {

    }

    draw() {
        this.ctx.clearRect(0,0,this.width, this.height);
        switch(this.status) {
            case "static":
                this.draw_static();
                break;
            case "live":
                this.draw_live();
                break;
        }
    }

    draw_static() {
        this.ctx.drawImage(this.static.frames[this.static.currentFrame], 0, 0, this.width, this.height);
    }

    draw_live() {
        for(var el in this.live.text) {
            this.ctx.fillStyle = this.live.text[el].fillStyle;
            this.ctx.font = this.live.text[el].font;
            this.ctx.fillText(this.live.text[el].text, this.live.text[el].x, this.live.text[el].y);
        }
    }
}


