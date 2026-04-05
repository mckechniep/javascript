const ball = document.querySelector("#ball");
const playBtn = document.querySelector("#play");
const pauseBtn = document.querySelector("#pause");
const reverseBtn = document.querySelector("#reverse");
const speedUpBtn = document.querySelector("#speed-up");
const slowDownBtn = document.querySelector("#slow-down");
const getSpeedBtn = document.querySelector("#get-current-speed");
const displaySpeed = document.querySelector("#display-speed");

const rollAnimation = [
  {
    transform: "rotate(0) translate3D(-50%, -50%, 0)",
    color: "white",
  },
  {
    color: "blue",
    offset: 0.3,
  },
  {
    transform: "rotate(360deg) translate3D(-50%, -50%, 0)",
    color: "white",
  },
];

const rollOptions = {
  duration: 3000,
  iterations: Infinity,
};

const roll = ball.animate(rollAnimation, rollOptions);

playBtn.addEventListener("click", () => {
  roll.playbackRate = 1; // whats this shit do? why is needed?
  roll.play();
});
pauseBtn.addEventListener("click", () => roll.pause());
reverseBtn.addEventListener("click", () => roll.reverse()); // .reverse only goes backwards as many times as it went forwards
speedUpBtn.addEventListener(
  "click",
  () => (roll.playbackRate = roll.playbackRate * 2)
);
slowDownBtn.addEventListener(
  "click",
  () => (roll.playbackRate = roll.playbackRate * 0.5)
);


function getCurrentSpeed() {
const durationSeconds = rollOptions.duration / 1000;
const baseAngularSpeed = 360 / durationSeconds; 
const currentSpeed = baseAngularSpeed * roll.playbackRate;
displaySpeed.textContent = `Current Speed = ${currentSpeed}`;
};

getSpeedBtn.addEventListener('click', getCurrentSpeed);

