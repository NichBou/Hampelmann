function press_lamp(lampid) {
    msg = create_msg("activateLamp", {
        lampId : lampid.split("_")[1]
    });
    ws_send(msg);
}

function lampe_anschalten(lampId) {
    document.getElementById("testlampe_"+lampId).src = "img/model/lampe_5.png";
    setTimeout(() => {
        document.getElementById("testlampe_"+lampId).src = "img/model/lampe_0.png";
    },2000);
}