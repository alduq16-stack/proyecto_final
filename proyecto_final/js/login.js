
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const errUsername = document.getElementById("err-username");
const errPassword = document.getElementById("err-password");


loginForm.addEventListener("submit", function(e) {
    limpiarError();

    let valido = true;

    if (usernameInput.value.trim() === "") {
        errUsername.textContent = "Ingrese su usuario o correo.";
        errUsername.classList.remove("hidden");
        valido = false;
    }

    if (passwordInput.value.trim() === "") {
        errPassword.textContent = "Ingrese su contraseña.";
        errPassword.classList.remove("hidden");
        valido = false;
    }

    if (!valido) {
        e.preventDefault();
    }
});
const limpiarError = () => {
    document.querySelectorAll('.error').forEach(el=> el.innerHTML = '');
    document.querySelectorAll('.input-error').forEach(el=> el.classList.remove('input-error'));
}
limpiarError();