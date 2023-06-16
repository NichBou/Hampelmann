
class Gameview {

    constructor({canvas,status,staticFrames,readyFrames,gameLength,settings}) {
        this.c = canvas;
        this.ctx = this.c.getContext("2d");
        this.width = this.c.width;
        this.height = this.c.height;
        this.timer = 0;
        this.startTime;
        this.gameLength = gameLength;
        this.timeLeft = gameLength;
        this.status = status;
        this.ctx.textAlign = "center";
        this.settings = settings;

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
                    font : "bold 120px Arial",
                    fillStyle : "white"
                },
                score : {
                    text : "0",
                    x : this.width / 2,
                    y : this.height / 2 + 130,
                    font : "bold 360px Arial",
                    fillStyle : "white"
                },
                timer : {
                    text : this.millisecondsToMinutesAndSeconds(gameLength),
                    x : this.width / 2,
                    y : this.height / 2 + this.height / 3,
                    font : "bold 90px Arial",
                    fillStyle : "white"
                }
            }
        }

        this.gameOver = {
            text : {
                playerName : {
                    text : "test",
                    x : this.width / 2,
                    y : this.height / 4,
                    font : "bold 120px Arial",
                    fillStyle : "white"
                },
                score : {
                    text : "0",
                    x : this.width / 2,
                    y : this.height / 2 + 130,
                    font : "bold 360px Arial",
                    fillStyle : "white"
                },
                erreicht : {
                    text : "erreicht",
                    x : this.width / 2,
                    y : this.height / 2 + this.height / 3,
                    font : "bold 90px Arial",
                    fillStyle : "white"
                }
            }
        }

        this.draw_static();
        console.log(this);
    }

    set_gameLength(length) {
        this.gameLength = length;
    }
    set_timer(time) {
        this.live.text.timer.text = time;
    }
    
    set_playername(name) {
        this.live.text.playerName.text = name;
    }
    get_playername() {
        return this.live.text.playerName.text;
    }

    set_score(score) {
        this.live.text.score.text = score;
    }
    get_score() {
        return parseInt(this.live.text.score.text);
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
            case "gameOver":
                this.update_gameOver();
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
                this.startTime = Date.now();
                var msg = create_msg("startGame",this.settings);
                ws_send(msg);
                return;
            }
            this.ready.timer = 0;
        }
        this.ready.timer++;
    }

    update_gameOver() {
        this.gameOver.text.playerName.text = this.live.text.playerName.text + " hat :";
        this.gameOver.text.score.text = this.live.text.score.text;
    }

    millisecondsToMinutesAndSeconds(millis) {
        var minutes = Math.floor(millis / 60000);
        var seconds = ((millis % 60000) / 1000).toFixed(0);
        return minutes + ":" + (seconds < 10 ? '0' : '') + seconds;
    }

    update_live() {
        var now = Date.now();
        var timePassed = now - this.startTime;
        this.timeLeft = this.gameLength - timePassed;

        this.set_timer(this.millisecondsToMinutesAndSeconds(this.timeLeft));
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
            case "gameOver":
                this.draw_gameOver();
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

    draw_gameOver() {
        for(var el in this.gameOver.text) {
            this.ctx.fillStyle = this.gameOver.text[el].fillStyle;
            this.ctx.font = this.gameOver.text[el].font;
            this.ctx.fillText(this.gameOver.text[el].text, this.gameOver.text[el].x, this.gameOver.text[el].y);
        }
    }
}


