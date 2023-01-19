function getReady() {
    var ui = document.getElementById("main_ui");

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