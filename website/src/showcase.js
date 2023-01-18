c = "";
ctx = "";
baseImg = "";
lampImg = "";

const SHOWCASE = {
    ganz : {
        image : "",
        lamps : ["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15"]
    },
    niedrig : {
        image : "",
        lamps : ["1","2","3","4","5"]
    },
    mittel : {
        image : "",
        lamps : ["6","7","8","9","10"]
    },
    hoch : {
        images : "",
        lamps : ["11","12","13","14","15"]
    },
}


const SHOWCASE_SETTINGS = {
    size : ""
}

const LAMPS = {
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

const LAMPS_STATE = {
    0 :  "",
    1 :  "",
    2 :  "",
    3 :  "",
    4 :  "",
    5 :  "",
}

function change_showcase(size) {

    c = document.getElementById("showcase");
    ctx = c.getContext("2d");

    SHOWCASE_SETTINGS.size = size;
    
    for(i=0; i < SHOWCASE[SHOWCASE_SETTINGS.size].lamps.length; i++) {
        LAMPS[SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]].time = new Date();
        LAMPS[SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]].state = Math.floor(Math.random() * (5 - 0 + 1) + 0);
    }
    requestAnimationFrame(animate_showcase);
}


animate_showcase = () => {
    ctx.clearRect(0,0,c.width, c.height);

    draw_base();
    
    draw_lamps();

    requestAnimationFrame(animate_showcase);

}

function draw_base() {
    ctx.drawImage(SHOWCASE[SHOWCASE_SETTINGS.size].image,0,0,c.width,c.height);
}

function draw_lamps() {
    for(i=0; i < SHOWCASE[SHOWCASE_SETTINGS.size].lamps.length; i++) {
        calc_lamp_state(SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]);

        lampImg = LAMPS_STATE[LAMPS[SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]].state];

        var xPos = LAMPS[SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]].xPos;
        var yPos = LAMPS[SHOWCASE[SHOWCASE_SETTINGS.size].lamps[i]].yPos;
        ctx.drawImage(lampImg,xPos,yPos,30,30);
    }
}

function calc_lamp_state(lampNr) {

    endTime = new Date();
    var timeDiff = endTime - LAMPS[lampNr].time;

    if(timeDiff >= 150) {
        if(LAMPS[lampNr].state < 5) {
            LAMPS[lampNr].state ++;
        }
        else {
            LAMPS[lampNr].state = 0; 
        }
        LAMPS[lampNr].time = new Date();
    }
}
