const formulario = document.getElementById('registroForm');

const patrones = {
    username: /^[a-zA-Z0-9\_\-]{4,16}$/, // Letras, numeros, guion y guion_bajo
    nombre: /^[a-zA-ZÀ-ÿ\s]{1,40}$/, // Letras y espacios, pueden llevar acentos.
    password: /^.{8,16}$/, // 8 a 16 digitos.
    correo: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
};

const mostrarError = (id, mensaje) => {     
    const errorElemento = document.getElementById(`err-${id}`);
    errorElemento.textContent = mensaje;
    errorElemento.style.display = 'block';

    document.getElementById(id).classList.add('input-error');
    //document.getElementById(id).classList.add('error');
}

const limpiarError = () => {
    document.querySelectorAll('.error').forEach(el=> el.innerHTML = '');
    document.querySelectorAll('.input-error').forEach(el=> el.classList.remove('input-error'));
}
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    limpiarError();
    
    let valid = true;   

    const username = formulario.username.value;
    console.log('nomrbes'+username);
    if(!patrones.username.test(username)){
        mostrarError('username', 'El usuario debe tener entre 4 y 16 caracteres y solo puede contener letras, numeros, guion y guion_bajo.');
        valid = false;
    }  
    const password = formulario.password.value;
    if(!patrones.password.test(password)){
        mostrarError('password', 'La contraseña debe tener entre 8 y 16 caracteres.');
        valid = false;
    }
    const correo = formulario.correo.value;
    console.log('correo'+formulario.correo);
    if(!patrones.correo.test(correo)){
        mostrarError('correo', 'El correo no es valido.');
        valid = false;
    }
    const confirmarcontrasenia = formulario.confirmarcontrasenia.value;
    if(password !== confirmarcontrasenia){
        mostrarError('confirmarcontrasenia', 'Las contraseñas no coinciden.');
        valid = false;
    }   
    if(!valid){
        e.preventDefault();
    }
    else
        alert('registro exitoso');
});

limpiarError();