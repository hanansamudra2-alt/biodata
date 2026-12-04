
const robot = document.getElementById("robotCursor");

if (robot) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let robotX = mouseX;
    let robotY = mouseY;

    // Ambil posisi cursor
    function updateMouse(event) {
        mouseX = event.clientX;
        mouseY = event.clientY;

        robot.classList.add("visible");
    }

    document.addEventListener("pointermove", updateMouse);

    // Tetap perbarui posisi saat halaman di-scroll
    window.addEventListener("scroll", () => {
        robot.style.left = robotX + "px";
        robot.style.top = robotY + "px";
    }, { passive: true });

    // Animasi mengikuti cursor
    function animateRobot() {
        robotX += (mouseX - robotX) * 0.18;
        robotY += (mouseY - robotY) * 0.18;

        robot.style.left = robotX + "px";
        robot.style.top = robotY + "px";

        requestAnimationFrame(animateRobot);
    }

    animateRobot();
}
// OPENING CURTAIN
window.addEventListener("load", function () {
    const curtain = document.getElementById("curtain");

    setTimeout(() => {
        curtain.remove();
    }, 2000);
});
// COUNTDOWN DAN OPENING CURTAIN
window.addEventListener("load", function () {
    const opening = document.getElementById("openingScreen");
    const countdown = document.getElementById("countdown");

    let number = 3;

    const timer = setInterval(() => {
        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);

            countdown.textContent = "WELCOME";

            setTimeout(() => {
                opening.classList.add("open");
            }, 700);

            setTimeout(() => {
                opening.remove();
            }, 2300);
        }
    }, 1000);
});
