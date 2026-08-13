// Vamos a construir la interactividad paso a paso durante la clase.

const button = document.getElementById('boton-saludo');
const message = document.getElementById('mensaje');
const buttonTema = document.querySelector("#boton-tema");
const buttonLike = document.querySelector("#boton-like");

let meGusta = 0;

button.addEventListener('click', () => {
    message.innerText = "Hola, Buenas";
});

buttonTema.addEventListener('click', () => {
    document.body.classList.toggle('tema-oscuro');
});

buttonLike.addEventListener('click', () => {
    meGusta++;
    // buttonLike.innerText = `Me gusta (${meGusta})`;
    buttonLike.textContent = "Me gusta: (" + meGusta + ")";
});