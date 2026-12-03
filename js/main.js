const soluciones = [
    "Solución fisiológica 0,9%",
    "Solución salina 0,45 %",
    "Dextrosa 5 %",
    "Dextrosa 10 %",
    "Dextrosa 5 % en solución salina 0,45 %",
    "Ringer simple",
    "Ringer lactato",
    "Hartmann",
    "Ringer acetato",
    "Plasma-Lyte"
];
const goteoMacro = (volumen, tiempo, a) => volumen / (tiempo * a);

function redondeoResult(resultado, resultEntero) {
    let calculo = resultado - resultEntero;
    if (calculo >= 0.5) {
        return resultEntero + 1;
    } else {
        return resultEntero;
    }
}

function pedirNumero(mensaje) {
    while (true) {
        const entrada = prompt(mensaje);
        if (entrada === null || entrada.trim() === "") {
            alert("No ingresó ningún valor");
            return null;
        }
        const numero = Number(entrada);
        if (Number.isNaN(numero) || numero <= 0) {
            alert("Error.\nIngresá solamente números mayores a 0");
        } else {
            return numero;
        }
    }
}

function pedirTexto(mensaje) {
    const entrada = prompt(mensaje);
    if (entrada === null || entrada.trim() === "") {
        alert("No ingresó ningún valor");
        return null;
    }
    return entrada.trim();
}


function pedirOpcion(mensaje) {
    while (true) {
        const entrada = prompt(mensaje);
        if (entrada === null || entrada.trim() === "") {
            return null;
        }
        const numero = Number(entrada);
        if (Number.isNaN(numero)) {
            alert("Error.\nIngresá solamente números");
        } else {
            return numero;
        }
    }
}

function listarSoluciones() {
    if (soluciones.length === 0) {
        return "La lista está vacía.";
    }
    let texto = "";
    let posicion = 1;
    for (const solucion of soluciones) {
        texto += posicion + ". " + solucion + "\n";
        posicion++;
    }
    return texto;
}


function normalizadas() {
    return soluciones.map(s => s.toLowerCase());
}

function existeSolucion(nombre) {
    return normalizadas().includes(nombre.toLowerCase());
}

function posicionSolucion(nombre) {
    return normalizadas().indexOf(nombre.toLowerCase());
}

function pedirIndice(mensaje) {
    const posicion = pedirNumero(mensaje + "\n\n" + listarSoluciones());
    if (posicion === null) return -1;
    const indice = posicion - 1;
    if (!Number.isInteger(indice) || indice < 0 || indice >= soluciones.length) {
        alert("Esa posición no existe en la lista.");
        return -1;
    }
    return indice;
}

function agregarAlFinal() {
    const nueva = pedirTexto("Ingresá el nombre de la solución a agregar al final:");
    if (nueva === null) return;
    if (existeSolucion(nueva)) {
        alert("Esa solución ya está en la lista.");
        return;
    }
    soluciones.push(nueva);
    alert("Agregada al final: " + nueva);
}

function agregarPrioritaria() {
    const nueva = pedirTexto("Ingresá el nombre de la solución prioritaria (se agrega al inicio):");
    if (nueva === null) return;
    if (existeSolucion(nueva)) {
        alert("Esa solución ya está en la lista.");
        return;
    }
    soluciones.unshift(nueva);
    alert("Agregada al inicio: " + nueva);
}

function quitarUltima() {
    if (soluciones.length === 0) {
        alert("La lista está vacía.");
        return;
    }
    const quitada = soluciones.pop();
    alert("Se quitó la última solución: " + quitada);
}

function quitarPrimera() {
    if (soluciones.length === 0) {
        alert("La lista está vacía.");
        return;
    }
    const quitada = soluciones.shift();
    alert("Se quitó la primera solución: " + quitada);
}

function modificarSolucion() {
    if (soluciones.length === 0) {
        alert("La lista está vacía.");
        return;
    }
    const indice = pedirIndice("¿Qué posición querés modificar?");
    if (indice === -1) return;

    const nuevoValor = pedirTexto("Nuevo valor para \"" + soluciones[indice] + "\":");
    if (nuevoValor === null) return;

    const anterior = soluciones[indice];
    soluciones[indice] = nuevoValor;
    alert("Se cambió \"" + anterior + "\" por \"" + nuevoValor + "\".");
}

function buscarSolucion() {
    const nombre = pedirTexto("Ingresá el nombre exacto de la solución a buscar:");
    if (nombre === null) return;
    if (existeSolucion(nombre)) {
        alert("Existe en la lista, en la posición " + (posicionSolucion(nombre) + 1) + ".");
    } else {
        alert("No se encontró \"" + nombre + "\" en la lista.");
    }
}

function calcularGuia() {
    if (soluciones.length === 0) {
        alert("No hay soluciones cargadas. Agregá una antes de calcular.");
        return;
    }

    const indice = pedirIndice("¿Qué solución vas a administrar? (Solo números).");
    if (indice === -1) return;
    const solucion = soluciones[indice];

    const volumen = pedirNumero("Ingresá el volumen (ej 500 ml) de la infusión que deseas administrar.\n(solo números).");
    if (volumen === null) return;

    const tiempo = pedirNumero("Ingresá el tiempo en horas en que se debe administrar.\n(solo números).");
    if (tiempo === null) return;

    const tipoDeGota = pedirNumero("¿Qué tipo de guía de suero deseas calcular? (Solo números).\n\n 1 Macrogoteo.\n 2 Microgoteo.\n");
    if (tipoDeGota === null) return;

    let factor;
    let nombreGoteo;
    switch (tipoDeGota) {
        case 1:
            factor = 3;
            nombreGoteo = "macrogotas";
            break;
        case 2:
            factor = 1;
            nombreGoteo = "microgotas";
            break;
        default:
            alert("Opción inválida. Elegí 1 o 2.");
            return;
    }

    const resultado = goteoMacro(volumen, tiempo, factor);
    const resultEntero = parseInt(resultado);
    const calculo = redondeoResult(resultado, resultEntero);

    alert(solucion + "\n\nLa velocidad de infusión en " + nombreGoteo + " es de " + calculo + " gotas/min.");
}

function administrarSoluciones() {
    let administrando = true;

    while (administrando) {
        const opcion = pedirOpcion(
            "ADMINISTRAR SOLUCIONES\n¿Qué deseas hacer?\n\n" +
            " 1 Ver soluciones.\n" +
            " 2 Agregar solución al final (push).\n" +
            " 3 Agregar solución prioritaria al inicio.\n" +
            " 4 Quitar la última solución .\n" +
            " 5 Quitar la primera solución.\n" +
            " 6 Modificar una solución por posición.\n" +
            " 7 Buscar una solución.\n\n" +
            " Cancelar para volver al menú principal."
        );

        if (opcion === null) {
            administrando = false;
            continue;
        }

        switch (opcion) {
            case 1: alert("Soluciones disponibles:\n\n" + listarSoluciones()); break;
            case 2: agregarAlFinal(); break;
            case 3: agregarPrioritaria(); break;
            case 4: quitarUltima(); break;
            case 5: quitarPrimera(); break;
            case 6: modificarSolucion(); break;
            case 7: buscarSolucion(); break;
            default: alert("Opción inválida.");
        }
    }
}

let inicio = true;

alert("¡Te doy la bienvenida!");

while (inicio) {
    const opcion = pedirOpcion(
        "MENÚ PRINCIPAL\n¿Qué deseas hacer? (Solo números)\n\n" +
        " 1 Calcular guía de suero.\n" +
        " 2 Administrar soluciones.\n\n" +
        " Cancelar para finalizar."
    );

    if (opcion === null) {
        alert("Finalizado");
        inicio = false;
        continue;
    }

    switch (opcion) {
        case 1: calcularGuia(); break;
        case 2: administrarSoluciones(); break;
        default: alert("Opción inválida.");
    }
}