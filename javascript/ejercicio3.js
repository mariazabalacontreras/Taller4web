const Titulo1 = document.createElement("h1");
Titulo1.textContent = " Descifra el numero del [1 - 100]";
document.body.appendChild(Titulo1);

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Escribe el numero";
document.body.appendChild(input);

const boton = document.createElement("button");
boton.textContent = "Jugar";
document.body.appendChild(boton);

const mensaje = document.createElement("p");
mensaje.textContent = "Descifra el número";
document.body.appendChild(mensaje);

const Intentostextos = document.createElement("p");
Intentostextos.textContent = "Intentos: 0";
document.body.appendChild(Intentostextos);

const Botonreiniciar = document.createElement("button");
Botonreiniciar.textContent = "Reiniciar";
document.body.appendChild(Botonreiniciar);

let secreto = Math.floor(Math.random() * 100) + 1;
let Intentos = 0;

boton.addEventListener("click",() =>{
    const Valor = parseInt(input.value);

    if (isNaN(Valor) || Valor < 1 || Valor > 100){
        mensaje.textContent = "Escriba el número valido entre 1 y 100";
        return;
    }

    Intentos++;
    Intentostextos.textContent = "Intentos:" + Intentos;

    if (Valor == secreto){
        mensaje.textContent = `¡Exelente! El número era ${secreto}. Lo lograste adivinar en ${Intentos} intentos.`;
        boton.disabled = true;
        input.disabled = true;
        Botonreiniciar.style.display = "inline";

    }else if (Valor < secreto){
        mensaje.textContent = "El número es mayor";

    }else {
        mensaje.textContent = "El número es menor";
    }

    input.value = "";
    input.focus();

})

Botonreiniciar.addEventListener("click", () => {
    secreto = Math.floor(Math.random() * 100) + 1;
    Intentos = 0;
    Intentostextos.textContent = "Intentos: 0";
    mensaje.textContent = "Nuevo número obtenido. ¡Trata de descubriro!";
    boton.disabled = false;
    input.disabled = false;
    input.value = "";
    input.focus();


});

const a = document.createElement("a");
a.href = "../index.html";
a.textContent = "Volver a la página principal";
document.body.appendChild(a);

const p7 = document.createElement("p");
p7.appendChild(a);
document.body.appendChild(p7);

