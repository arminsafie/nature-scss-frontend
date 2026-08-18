// let root = document.getElementById("root");

// root.innerHTML = "<h1>this is a new text</h1>";
// root.innerHTML =
//   "<img src='../img/pexels-markus-spiske-316398.jpg' class ='boo'/>";

// let link = document.getElementById("googleLink");

// link.href = "https://malltina.com/";
// link.innerHTML = "google";
// link.style.color = "black";
// link.style.textDecoration = "none";
// link.style.fontSize = "100px";

const handleSubmit = () => {
  let input = document.getElementById("submit").value;
  alert(input);
};

let btn1 = document.getElementById("btn-1");
btn1.style.color = "black";
btn1.style.backgroundColor = "lightgreen";
btn1.style.border = "1px solid black";
btn1.style.borderRadius = "9px";
btn1.style.padding = "20px";
btn1.innerHTML = "click me";
btn1.style.fontSize = "18px";
btn1.style.textDecoration = "none";
btn1.addEventListener("click", function () {
  btn1.style.backgroundColor = "lime";
  btn1.style.borderRadius = "30px";
  btn1.style.border = "3px solid black";
  btn1.style.fontSize = "22px";
});
btn1.addEventListener("mousemove", function () {
  btn1.style.backgroundColor = "blue";
});
btn1.addEventListener("mouseout", function () {
  btn1.style.backgroundColor = "red";
});

let main = document.getElementById("main");
main.innerHTML = "<h1 id = 'heading1'></h1>";
let headig = document.getElementById("heading1");
headig.innerHTML = "this is heading";
