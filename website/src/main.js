var showCase;
var fpsInterval;
var gameviewTimer;
var gameviewThen;
var gameView;
var audioLoader;
var staticLoaded = 0;
var staticNum = 4;
var readyFrames;
var rankingData;

var SETTINGS = {
    username : "",
    length : "20000",
    gamearea : "full"
}

// window.oncontextmenu = (e) => {
//     e.preventDefault();
//     e.target.click();
// }
// window.mousedown = (e) => {
//     if(e.which == 2) {
//         e.preventDefault();
//         e.target.click();
//     }
// }

// window.mouseup = (e) => {
//     if(e.which == 2) {
//         e.preventDefault();
//     }
// }

window.addEventListener("keydown", keyHandler);

window.onload = () => {
    document.getElementById("username_input").focus();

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
                    readyFrames : readyFrames,
                    gameLength : parseInt(SETTINGS.length),
                    settings : SETTINGS
                });
                gameView_loop();
            }
        }
    }
    
}

function keyHandler(e) {
    if(gameView.status != "static") {
        return false;
    }

    const settingsBtns = {
        2 : document.querySelectorAll('[data-hoehe~="low"]')[0],
        3 : document.querySelectorAll('[data-hoehe~="high"]')[0],
        4 : document.querySelectorAll('[data-hoehe~="full"]')[0],
        5 : document.querySelectorAll('[data-hoehe~="mid"]')[0],
        7 : document.querySelectorAll('[data-length~="20000"]')[0],
        8 : document.querySelectorAll('[data-length~="40000"]')[0],
        9 : document.querySelectorAll('[data-length~="60000"]')[0],
        0 : document.querySelectorAll('[data-length~="90000"]')[0],
        "ArrowDown" : document.getElementById("settings_btn"),
        "ArrowUp" : document.getElementById("settings_btn"),
        "Enter" : document.getElementById("startgame_btn")
    }

    if(e.key in settingsBtns) {
        var btn = settingsBtns[e.key];
        console.log(btn);
        btn.click();
    }
}

function set_ranking_data(data) {
    rankingData = new RankingData(data);
    document.getElementById("ranking_ausgabe").appendChild(rankingData.table);
}

function change_ranking_settings(height,length) {
    var rankingTable = rankingData.create_table(height,length,10);
    document.getElementById("ranking_ausgabe").innerHTML = "";
    document.getElementById("ranking_ausgabe").appendChild(rankingTable);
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

        if(gameView.timeLeft <= 0) {
            gameView.set_status("gameOver");
            gameView.update();
            gameView.draw();

            window.addEventListener("keydown", (e) => {
                window.location.href = window.location.href;
            });
            return;
        }
        gameView.draw();

        gameviewThen = Date.now();
    }
    requestAnimationFrame(gameView_loop);
}


function open_settings(btn) {
    var open = btn.dataset.openSettings;
    var settingsrows = document.getElementsByClassName("settingsrow");

    if(open == "true") {
        for(var i = 0; i < settingsrows.length; i++) {
            settingsrows[i].style.display = "none";
        }
        document.getElementById("showcase_div").style.display = "none";
        document.getElementById("ranking_div").style.display = "none";
        document.getElementById("placeHolder").style.flex = "25%";
        document.getElementById("placeHolder").style.maxWidth = "25%";
        btn.dataset.openSettings = "false";
        document.getElementById("username_input").focus();
        return;
    }
    else {
        for(var i = 0; i < settingsrows.length; i++) {
            settingsrows[i].style.display = "block";
        }
        document.getElementById("showcase_div").style.display = "block";
        document.getElementById("ranking_div").style.display = "block";
        document.getElementById("placeHolder").style.flex = "8.333333%";
        document.getElementById("placeHolder").style.maxWidth = "8.333333%";
        btn.dataset.openSettings = "true";
        document.getElementById("username_input").blur();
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
    if(btn.tagName == "IMG") {
        btn = btn.parentElement;
    }
    btnClass = btn.className.split(" ")[0];
    btns = document.getElementsByClassName(btnClass);

    for(i = 0; i < btns.length; i++) {
        btns[i].dataset.targetActive = "disabled";
        btns[i].style.removeProperty('box-shadow');
    }
    var backgroundColor = getComputedStyle(btn).backgroundColor;
    var boxShadow = "rgba"+backgroundColor.split("rgb")[1].split(")")[0]+",0.5)";
    btn.style.boxShadow = "0px 0px 3px 5px "+boxShadow;

    btn.dataset.targetActive = "active";

    if(btn.classList.contains("spielhoehebtns")) {
        hoehe = btn.dataset.hoehe;
        set_gamearea(hoehe);
        showCase.change_area(hoehe);
    }
    else {
        length = btn.dataset.length;
        set_length(length);
    }

    var activeSettings = document.querySelectorAll('[data-target-active~="active"]');

    var length = "";
    var height = "";
    for(var i = 0; i < activeSettings.length; i++) {
        if (activeSettings[i].hasAttribute("data-length")) {
            length = parseInt(activeSettings[i].dataset.length);
        }
        if (activeSettings[i].hasAttribute("data-hoehe")) {
            height = activeSettings[i].dataset.hoehe;
        }
    }

    change_ranking_settings(height,length);
    
}


function set_username(username) {
    SETTINGS["username"] = username;
}
function set_length(length) {
    SETTINGS["length"] = length;
}
function set_gamearea(gamearea) {
    SETTINGS["gamearea"] = gamearea;
}

function start_game() {
    if(SETTINGS["username"] == "") {
        alert("Bitte geben Sie einen Usernamen an!");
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
    gameView.set_gameLength(parseInt(SETTINGS["length"]));
    gameView.set_timer(parseInt(SETTINGS["length"]));
    gameView.set_playername(SETTINGS["username"]);
    gameView.set_status("ready");
}


function playSound(name) {
    audioLoader.sound[name].cloneNode(true).play();
}
