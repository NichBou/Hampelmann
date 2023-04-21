var showCase;
var fpsInterval;
var gameviewTimer;
var gameviewThen;
var gameView;
var audioLoader;
var staticLoaded = 0;
var staticNum = 4;
var readyFrames;

const SETTINGS = {
    username : "",
    difficulty : "easy",
    gamearea : "full"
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

    audioLoader = new Audioloader();

    var showcaseCanvas = document.getElementById("showcase");
    showcaseCanvas.width = "300";
    showcaseCanvas.height = "400";

    showCase = new Showcase({
        canvas : showcaseCanvas,
    });

    fpsInterval = 1000 / 12;
    gameviewTimer = 0;
    gameviewThen = Date.now();

    showCase.change_area("full");
    showcase_loop();

    var gameviewCanvas = document.getElementById("gameView");
    gameviewCanvas.width = window.innerWidth;
    gameviewCanvas.height = window.innerHeight;

    var staticFrames = preload_staticImages();

    var readyFrames = preload_readyupImages();

    for(var i = 0; i < Object.keys(staticFrames).length; i++) {
        staticFrames[i].onload = () => {
            staticLoaded++;
            if (staticLoaded == staticNum) {
                gameView = new Gameview({
                    canvas : gameviewCanvas,
                    status : "static",
                    staticFrames : staticFrames,
                    readyFrames : readyFrames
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

function preload_readyupImages() {
    var readyFrames = {};
    for(var i = 1; i <= 3; i++) {
        var ready_img = new Image();
        ready_img.src = "img/readyup/"+i+".png";
        readyFrames[i] = ready_img;
    }

    return readyFrames;
}

function showcase_loop() {
    showCase.draw();

    if(typeof gameView === 'undefined'){
        requestAnimationFrame(showcase_loop);
    }
    else {
        if(gameView.status == "static"){
            requestAnimationFrame(showcase_loop);
        }  
    }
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
        btn.dataset.openSettings = "false";
        return;
    }
    else {
        for(var i = 0; i < settingsrows.length; i++) {
            settingsrows[i].style.display = "block";
        }
        document.getElementById("showcase_div").style.display = "block";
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

    gameView.set_playername(SETTINGS["username"]);
    msg = create_msg("callForStart","true");
    ws_send(msg);
    console.log(SETTINGS);
}

function getReady() {
    var ui = document.getElementById("main_container");
    ui.dataset.hideMe = "true";
    gameView.set_status("ready");
}

function playSound(name) {
    audioLoader.sound[name].cloneNode(true).play();
}
