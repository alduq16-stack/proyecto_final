const cuadro = document.getElementById('cuadro');

let x = 100;
let y = 100;
const paso = 10; 

cuadro.addEventListener("keydown", (event) => {
    console.log(event.key);
    switch(event.key) {
        case 'ArrowUp': 
            y = Math.max(0, y - paso);
            break;
        case 'ArrowDown': 
            y = Math.min(window.innerHeight - cuadro.offsetHeight, y + paso);
            break;
        case 'ArrowLeft': 
            x = Math.max(0, x - paso);
            break;
        case 'ArrowRight':
            x = Math.min(window.innerWidth - cuadro.offsetWidth, x + paso);
            break;
    }   
    cuadro.style.transform = `translate(${x}px, ${y}px)`;
});

cuadro.addEventListener("scroll", (event) => {
    console.log("Scrolled", event);
    cuadro.style.width = (cuadro.offsetWidth + 10) + "px";
    cuadro.style.height = (cuadro.offsetHeight + 10) + "px";
});

cuadro.tabIndex = 0; 
cuadro.style.position = 'absolute';
cuadro.style.left = '0px';
cuadro.style.top = '0px';
cuadro.style.transform = `translate(${x}px, ${y}px)`;

document.addEventListener("mousemove", function (event) {
    document.getElementById("coordenadas").textContent =
      "X: " + event.clientX + " | Y: " + event.clientY;
  });

