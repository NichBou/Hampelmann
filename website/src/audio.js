class Audioloader {
    constructor() {
        this.preloadMe = ["coin","racestart"];
        this.sound = {};
        this.preload();
        console.log(this);
    }

    preload() {
        for(var i = 0; i < this.preloadMe.length; i++) {
            var audio = new Audio("audio/"+this.preloadMe[i]+".wav");
            this.sound[this.preloadMe[i]] = audio;
        }
    }

    playSound(name) {
        this.sound[name].play();
    }
}