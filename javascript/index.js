var Titulo1 = document.createElement ("h1");
Titulo1.textContent = "Guia Defenitiva: HTML";
document.body.append(Titulo1);

var Texto2 = document.createElement("p");
Texto2.textContent = "Seleccione un ejercicio para practicar las etiquetas solicitadas en clase.";
document.body.append(Texto2);

var Titulo2 = document.createElement ("h3");
Titulo2.textContent = "Ejercicios";
document.body.append(Titulo2);

var link = document.createElement("a");
link.href = "./html/ejercicio1.html";
link.textContent = "Ejercicio 1 "; 
document.body.appendChild(link);

var Texto3 = document.createElement("p");
Texto3.innerHTML = " H1–H6, varios &lt;p&gt;,<strong>&lt;strong&gt;</strong> , <em>&lt;em&gt;</em>. Tema: HTML como lenguaje de marcado (no programación).";
document.body.append(Texto3);

var link = document.createElement("a");
link.href = "./html/ejercicio3.html";
link.textContent = "Ejercicio 3";
document.body.appendChild(link);

var Texto4 = document.createElement("p");
Texto4.innerHTML = "Se esta creando un numero al azar para que usted logre adivinarlo";
document.body.append(Texto4);

var link = document.createElement("a");
link.href = "./html/ejercicio4.html";
link.textContent = "Ejercicio 4"
document.body.appendChild(link);

var Texto5 = document.createElement("p");
Texto5.innerHTML = " Registrar estudiantes";
document.body.append(Texto5);






