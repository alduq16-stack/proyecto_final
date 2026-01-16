const divContenedor = document.getElementById('contenedor');

divContenedor.addEventListener("mouseover", () => {
    divContenedor.style.borderColor = "red";    
});



let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intentos = 0;

const inputNumero = document.getElementById('numero_ingresado');
const botonAdivinar = document.getElementById('boton_adivinar');
const mensaje = document.getElementById('mensaje');
const intentosTexto = document.getElementById('intentos');
const botonReiniciar = document.getElementById('reiniciar');

botonAdivinar.addEventListener('click', () => {
    const numeroIngresado = parseInt(inputNumero.value);
    if(isNaN(numeroIngresado) || numeroIngresado < 1 || numeroIngresado > 10) {
        mensaje.textContent = "Por favor, ingresa un número válido entre 1 y 10.";
        return;
    }
    if(numeroIngresado === numeroSecreto) {
        mensaje.textContent = `¡Felicidades! Has adivinado el número ${numeroSecreto} en ${intentos + 1} intentos.`;
        mensaje.style.color = "green";
        botonAdivinar.disabled = true;
        botonReiniciar.style.display = 'inline';
    }
    else if(numeroIngresado < numeroSecreto) {
        mensaje.textContent = "El número es mayor. Intenta de nuevo.";
        mensaje.style.color = "red";
    }
    else {
        mensaje.textContent = "Demasiado alto. Intenta de nuevo.";
        mensaje.style.color = "red";
    }
    inputNumero.value = '';
    intentosTexto.textContent = `Intentos: ${intentos + 1}`;
    intentos++;
});

botonReiniciar.addEventListener('click', () => {
    botonReiniciar.addEventListener("mouseout", () => {
        botonReiniciar.style.borderColor = "red";    
    });
    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    intentos = 0;
    mensaje.textContent = '';
    intentosTexto.textContent = '';
    botonAdivinar.disabled = false;
    botonReiniciar.style.display = 'none';
});


botonReiniciar.addEventListener('mouseover', () => {
    botonReiniciar.style.color = "red";
});