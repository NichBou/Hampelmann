var showCase;
var fpsInterval;
var gameviewTimer;
var gameviewThen;
var gameView;
var staticLoaded = 0;
var staticNum = 4;

const SETTINGS = {
    username : "",
    difficulty : "easy",
    gamearea : "ganz"
}


window.onload = () => {
    var settingBtns = document.getElementsByClassName("settings");
    for(i = 0; i < settingBtns.length; i++) {
        settingBtns[i].addEventListener("click",change_setting);
    }

    if ("WebSocket" in window){
        websocket = true;
    }else{
        // no web socket support
        websocket = false;
    }
    var msg = { event: 'newClient' };
    ws_send(msg);


    var showcaseCanvas = document.getElementById("showcase");
    showcaseCanvas.width = "300";
    showcaseCanvas.height = "400";

    showCase = new Showcase({
        canvas : showcaseCanvas,
    });

    fpsInterval = 1000 / 60;
    gameviewTimer = 0;
    gameviewThen = Date.now();

    showCase.change_area("full");
    showcase_loop();

    var gameviewCanvas = document.getElementById("gameView");
    gameviewCanvas.width = window.innerWidth;
    gameviewCanvas.height = window.innerHeight;

    var staticFrames = preload_staticImages();

    for(var i = 0; i < Object.keys(staticFrames).length; i++) {
        staticFrames[i].onload = () => {
            staticLoaded++;
            console.log(staticLoaded);
            if (staticLoaded == staticNum) {
                gameView = new Gameview({
                    canvas : gameviewCanvas,
                    status : "static",
                    staticFrames : staticFrames
                });
                gameView_loop();
            }
        }
    }
    
}


function preload_staticImages() {
    var staticFrames = {};
    for(var i = 0; i < 4; i++) {
        var static_img = new Image();
        static_img.src = "img/background/background_"+i+".png";
        staticFrames[i] = static_img;
    }

    return staticFrames;
}

function showcase_loop() {
    showCase.draw();
    requestAnimationFrame(showcase_loop);
}

function gameView_loop() {
    var gameviewNow = Date.now();
    var elapsed = gameviewNow - gameviewThen;

    if(elapsed > fpsInterval) {
        gameView.update();

        gameView.draw();

        gameviewThen = Date.now();
    }
    requestAnimationFrame(gameView_loop);
}

function open_settings(btn) {
    var open = btn.dataset.openSettings;
    var settingsrows = document.getElementsByClassName("settingsrow");
    console.log(settingsrows);

    if(open == "true") {
        for(var i = 0; i < settingsrows.length; i++) {
            settingsrows[i].style.display = "none";
        }
        document.getElementById("showcase_div").style.display = "none";
        document.getElementById("startgame_row").style.display = "flex";
        btn.dataset.openSettings = "false";
        return;
    }
    else {
        for(var i = 0; i < settingsrows.length; i++) {
            settingsrows[i].style.display = "block";
        }
        document.getElementById("showcase_div").style.display = "block";
        document.getElementById("startgame_row").style.display = "none";
        btn.dataset.openSettings = "true";
        return;
    }
}

function open_test(btn) {
    var open = btn.dataset.openTest;

    if(open == "true") {
        document.getElementById("test_ui").style.display = "none";
        document.getElementById("main_ui").style.display = "flex";
        btn.dataset.openTest = "false";
        return;
    }
    else {
        document.getElementById("test_ui").style.display = "flex";
        document.getElementById("main_ui").style.display = "none";
        btn.dataset.openTest = "true";
        return;
    }
}

function change_setting(e) {
    btn = e.target;
    btnClass = btn.className.replace("settings ","");
    btns = document.getElementsByClassName(btnClass);

    for(i = 0; i < btns.length; i++) {
        btns[i].dataset.targetActive = "disabled";
    }

    btn.dataset.targetActive = "active";

    if(btn.className.replace("settings ","") == "spielhoehebtns") {
        hoehe = btn.dataset.hoehe;
        set_gamearea(hoehe);
        showCase.change_area(hoehe);
    }
    else {
        difficulty = btn.dataset.difficulty;
        set_difficulty(difficulty);
    }
}


function create_img(src,id) {
    var img = document.createElement("img");
    img.setAttribute("style","display:none");
    img.setAttribute("id",id);
    img.setAttribute("src",src);
    document.body.appendChild(img);

    return img;
}

function set_username(username) {
    SETTINGS["username"] = username;
}
function set_difficulty(difficulty) {
    SETTINGS["difficulty"] = difficulty;
}
function set_gamearea(gamearea) {
    SETTINGS["gamearea"] = gamearea;
}

function start_game() {
    if(SETTINGS["username"] == "") {
        alert("Bitte gib nen Username an Bruder!");
        return false;
    }

    msg = create_msg("callForStart",SETTINGS);
    ws_send(msg);
    console.log(SETTINGS);
}

function getReady() {
    var ui = document.getElementById("main_container");
    animate_start(ui,true);
}

function animate_start(div, hide) {
    if(hide) {
        div.dataset.hideMe = "true"
        setTimeout(readySetGo,100);
    }
    else {
        div.dataset.hideMe = "false"
    }
}
