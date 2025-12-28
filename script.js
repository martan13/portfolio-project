let image = document.getElementById("image");

let geBigger = () => {
  image.style.transform = "scale(1.2)";
}

image.addEventListener("mouseover", geBigger);

let goSmaller = () => {
  image.style.transform = "scale(1)";
}

image.addEventListener("mouseout", goSmaller);

let header = document.getElementById("header");

let color = () => {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);
  return `rgb(${red}, ${green}, ${blue})`;
}

let changeColor = () => {
  header.style.backgroundColor = color();
}

setInterval(changeColor, 1000);