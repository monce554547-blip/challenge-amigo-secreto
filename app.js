// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema
let listaNombres = [];
let total = 0;
let numeroSorteado = false;

function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value; 

    // Validar  espacios
    if (nombre.trim() === "") {
        alert("Por favor ingresa un nombre válido.");
        return;
    }

    // Verificar si el nombre ya existe en la lista
    let nombreRepetido = false;
    for (let i = 0; i < total; i++) {
        if (listaNombres[i] === nombre) {
            nombreRepetido = true;
            break;
        }
    }

    if (nombreRepetido) {
        alert("Ese nombre ya fue agregado");
        return;
    }

    // Agregar nombre a la lista
    listaNombres[total] = nombre;
    total++;

    // Mostrar nombre en la lista 
    let ul = document.getElementById("listaAmigos");
    let li = document.createElement("li");
    li.textContent = nombre;
    ul.appendChild(li);

    // Limpiar input
    input.value = "";
}

function sortearAmigo() {
    if (numeroSorteado) {
        alert("Ya se sorteó un amigo secreto");
        return;
    }

    if (total < 2) {
        alert("Debes ingresar al menos dos nombres para hacer el sorteo");
        return;
    }

    let indice = Math.floor(Math.random() * total);
    let nombreSorteado = listaNombres[indice];

    let resultado = document.getElementById("resultado");
    let li = document.createElement("li");
    li.textContent = "El amigo secreto es: " + nombreSorteado;
    resultado.appendChild(li);

    numeroSorteado = true;
}
