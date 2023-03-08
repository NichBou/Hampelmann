
class Gameview {

    constructor({canvas,status,staticFrames}) {
        this.c = canvas;
        this.ctx = this.c.getContext("2d");
        this.width = this.c.width;
        this.height = this.c.height;
        this.timer = 0;
        this.ctx.textAlign = "center";
        this.status = status;

        this.static = {
            currentFrame : 0,
            frames : staticFrames,
            timer : 0,
            frameChange : 50
        }

        this.ready = {
            text : 3,
            fontSize : 3,
            x : this.width / 2,
            y : this.height / 2,
            timer : 0,
            phase : 1
        }

        this.draw_static();
        console.log(this);
    }

    update_status(status) {
        this.status = status;
    }

    update() {
        switch(this.status) {
            case "static":
                this.update_static();
                break;
            case "ready":
                this.update_ready();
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
        if(this.ready.timer == 60) {
            this.ready.phase++;
            this.ready.x = this.width / 2;
            this.ready.y = this.height / 2;
            this.ready.timer = 0;
            if(this.phase == 1) {
                this.ready.text = 3;
            }
            else if(this.phase == 2) {
                this.ready.text = 2;
            }
            else if(this.phase == 3) {
                this.ready.text = 1;
            }
            else {
                this.status = "goLive";
                this.ready.text = 3;
                this.ready.phase = 1;
                return
            }
        }
        else {
            this.ready.fontSize += 0.2;
            this.ctx.font = this.ready.fontSize+"px arial";
        }

        this.ready.timer++;
    }

    draw() {
        switch(this.status) {
            case "static":
                this.draw_static();
                break;
            case "ready":
                this.draw_ready();
                break;
        }
    }

    draw_static() {
        this.ctx.drawImage(this.static.frames[this.static.currentFrame], 0, 0, this.width, this.height);
    }

    draw_ready() {
        this.ctx.fillText(this.ready.text, this.ready.x, this.ready.y);
    }
}





function readySetGo() {
    var container = document.getElementById("main_container");
    var containerPos = container.getBoundingClientRect();
    document.getElementById("test_btn").style.display = "none";
    // document.getElementById("header").style.display = "none";

    var leftPos = containerPos.left;
    var topPos = containerPos.top;
    var scale = 1.01;
    var opaq = 1;

    container.style.position = "absolute";

    var loop = () => {
        console.log("xd");
        leftPos -= 6;
        topPos -= 22;
        scale += 1;
        opaq -= 1/70;

        container.style.transform = "scale("+scale+")";
        container.style.top = topPos+"px";
        container.style.left = leftPos+"px";
        container.style.opacity = opaq;

        if(scale <= 70) {
            requestAnimationFrame(loop);
        }
        else {
            container.style.transform = null;
            container.style.left = null;
            container.style.top = null;
            container.style.height = "969px";
            container.style.position = "relative";
            container.style.opacity = "1";
            container.style.display = "none";
        }
    }
    requestAnimationFrame(loop);
    
}
