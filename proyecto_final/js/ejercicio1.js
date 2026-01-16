const btnazul = document.getElementById('btn_1');
const btnrojo = document.getElementById('btn_2');
const btnverde = document.getElementById('btn_3');
const cuadro = document.getElementById('cuadro_texto');
const mensaje = document.getElementById('mensaje');
const contadorLabel = document.getElementById('contador');
let contador=0;


btnazul.addEventListener("click", () => {
    cuadro.style.backgroundColor = "blue"; 
    contador++;
    contadorLabel.textContent = `Contador: ${contador}`;
});

btnrojo.addEventListener("click", () => {
    cuadro.style.backgroundColor = "red";  
    contador++;  
    contadorLabel.textContent = `Contador: ${contador}`;
});

btnverde.addEventListener("click", () => {
    cuadro.style.backgroundColor = "green";  
    contador++;  
    contadorLabel.textContent = `Contador: ${contador}`;
});

cuadro.addEventListener("dblclick", () => {
    cuadro.style.backgroundColor = "white";  
    contador++;  
    contadorLabel.textContent = `Contador: ${contador}`;
});

cuadro.addEventListener("mouseover", () => {
    cuadro.style.borderColor = "red";    
    contador++;
    contadorLabel.textContent = `Contador: ${contador}`;
});

cuadro.addEventListener("mouseenter", () => {
    mensaje.textContent = "¡Estás dentro del cuadro lo lograste punto extra!";
    contador++;
    contadorLabel.textContent = `Contador: ${contador}`;
});

cuadro.addEventListener("mouseleave", () => {
    mensaje.textContent = "";
    contador++;
    contadorLabel.textContent = `Contador: ${contador}`;
});