function showMesage() {
  alert("Hello, welcome to my portfolio!");
}

var i = 0;
var txt = " Saya Rafly Irsandi";
var speed = 150;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("demo").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

window.onload = function () {
  typeWriter();
};
