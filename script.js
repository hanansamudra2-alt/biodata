
const robot = document.getElementById("robotCursor");

let mouseX = -100;
let mouseY = -100;

let robotX = -100;
let robotY = -100;

// Mengikuti posisi mouse
document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// Animasi gerakan robot yang halus
function animateRobot() {
    robotX += (mouseX - robotX) * 0.12;
    robotY += (mouseY - robotY) * 0.12;

    robot.style.left = robotX + "px";
    robot.style.top = robotY + "px";

    requestAnimationFrame(animateRobot);
}

animateRobot();
