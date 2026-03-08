let container = document.querySelector(".container");
let btn = document.querySelector(".btn");
let interval;
btn.addEventListener("click", function (ele) {
    if (btn.classList.contains("clicked")) {
        btn.innerHTML = "start";
        btn.classList.remove("clicked");
        clearInterval(interval);
    } else {
        btn.classList.add("clicked");
        btn.innerHTML = "stop";
        if (interval) {
            return;
        }
        interval = setInterval(function () {
            let randomColor =
                "#" +
                Math.floor(Math.random() * 16777215)
                    .toString(16)
                    .padStart(6, "0");
            container.style.backgroundColor = randomColor;
        }, 1000);
    }
});
