
const SETTINGS = {
    username : "",
    difficulty : "easy",
    gamearea : "ganz"
}

window.onload = () => {
    settingBtns = document.getElementsByClassName("settings");
    for(i = 0; i < settingBtns.length; i++) {
        settingBtns[i].addEventListener("click",change_setting);
    }

    c.width = "300px";
    c.height = "400px";

    if ("WebSocket" in window){
        websocket = true;
    }else{
        // no web socket support
        websocket = false;
    }
    
    var msg = { event: 'newClient', };
    ws_send(msg);

    img_preloader();
    change_showcase("ganz");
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
        change_showcase(hoehe);
    }
    else {
        difficulty = btn.dataset.difficulty;
        set_difficulty(difficulty);
    }
}

function img_preloader() {
    SHOWCASE.ganz.image = create_img("img/model/ganz.png","base_ganz");
    SHOWCASE.niedrig.image = create_img("img/model/niedrig.png","base_niedrig");
    SHOWCASE.mittel.image= create_img("img/model/mittel.png","base_mittel");
    SHOWCASE.hoch.image = create_img("img/model/hoch.png","base_hoch");

    LAMPS_STATE[0] = create_img("img/model/lampe_0.png","lampe_0");
    LAMPS_STATE[1] = create_img("img/model/lampe_1.png","lampe_1");
    LAMPS_STATE[2] = create_img("img/model/lampe_2.png","lampe_2");
    LAMPS_STATE[3] = create_img("img/model/lampe_3.png","lampe_3");
    LAMPS_STATE[4] = create_img("img/model/lampe_4.png","lampe_4");
    LAMPS_STATE[5] = create_img("img/model/lampe_5.png","lampe_5");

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


