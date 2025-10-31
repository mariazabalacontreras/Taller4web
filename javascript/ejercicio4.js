const titulo = document.createElement("h2");
titulo.textContent = "Registro de Estudiantes";
document.body.appendChild(titulo);

const subtituloAgregar = document.createElement("h3");
subtituloAgregar.textContent = "Agregar estudiante";
document.body.appendChild(subtituloAgregar);

const inputNombre = document.createElement("input");
inputNombre.placeholder = "Nombre";

const inputEdad = document.createElement("input");
inputEdad.type = "number";
inputEdad.placeholder = "Edad";

const inputId = document.createElement("input");
inputId.type = "number";
inputId.placeholder = "Número de identificación";

document.body.appendChild(inputNombre);
document.body.appendChild(document.createElement("br"));
document.body.appendChild(inputEdad);
document.body.appendChild(document.createElement("br"));
document.body.appendChild(inputId);
document.body.appendChild(document.createElement("br"));

const btnAgregar = document.createElement("button");
btnAgregar.textContent = "Agregar estudiante";
document.body.appendChild(btnAgregar);

const subtituloBuscar = document.createElement("h3");
subtituloBuscar.textContent = "Buscar estudiante";
document.body.appendChild(subtituloBuscar);

const inputBuscar = document.createElement("input");
inputBuscar.type = "number";
inputBuscar.placeholder = "ID a buscar";

const btnBuscar = document.createElement("button");
btnBuscar.textContent = "Buscar";
document.body.appendChild(inputBuscar);
document.body.appendChild(document.createElement("br"));
document.body.appendChild(btnBuscar);

const resultado = document.createElement("p");

document.body.appendChild(resultado);

const estudiantes = [];

btnAgregar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const edad = parseInt(inputEdad.value);
  const id = parseInt(inputId.value);

  if (!nombre || isNaN(edad) || isNaN(id)) {
    resultado.textContent = "Por favor completa todos los campos.";
    return;
  }

  const nuevo = { nombre, edad, id };
  estudiantes.push(nuevo);
  resultado.textContent = `Estudiante agregado: ${nombre}, Edad: ${edad}, ID: ${id}`;

  inputNombre.value = "";
  inputEdad.value = "";
  inputId.value = "";
});

btnBuscar.addEventListener("click", () => {
  const idBuscado = parseInt(inputBuscar.value);
  if (isNaN(idBuscado)) {
    resultado.textContent = "Por favor ingresa un ID válido.";
    return;
  }

  const estudianteEncontrado = estudiantes.find(e => e.id === idBuscado);

  if (estudianteEncontrado) {
    inputNombre.value = estudianteEncontrado.nombre;
    inputEdad.value = estudianteEncontrado.edad;
    inputId.value = estudianteEncontrado.id;
    resultado.textContent = `Estudiante encontrado: ${estudianteEncontrado.nombre}`;
  } else {
    resultado.textContent = "No se encontró ningún estudiante con ese ID.";
  }
});

var a = document.createElement("a");
a.href = "../index.html";
a.textContent = "Volver a la página principal";
document.body.append(a)