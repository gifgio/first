let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");

let scale = 1;

noBtn.addEventListener("click", () => {
    scale += 0.2;
    yesBtn.style.transform = `scale(${scale})`;
});

yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
});
