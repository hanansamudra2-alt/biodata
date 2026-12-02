
const robot = document.getElementById("robotCursor");

if (robot) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener("pointermove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;

        robot.classList.add("visible");
    });

    function animateRobot() {
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;

        robot.style.left = currentX + "px";
        robot.style.top = currentY + "px";

        requestAnimationFrame(animateRobot);
    }

    animateRobot();
}
