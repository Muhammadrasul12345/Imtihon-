let hourBox = document.querySelector(".hour");
let minuteBox = document.querySelector(".minute");
let secondBox = document.querySelector(".second");
let ampmBox = document.querySelector(".ampm");

function soat() {
  let now = moment();

  let hour = now.format("hh");
  let minute = now.format("mm");
  let second = now.format("ss");
  let ampm = now.format("A");

  hourBox.innerHTML = hour;
  minuteBox.innerHTML = minute;
  secondBox.innerHTML = second;
  ampmBox.innerHTML = ampm;
}
setInterval(soat , 1000)

soat();