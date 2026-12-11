
const prompt = require("prompt-sync")();

let expresion = prompt("Ingrese la expresion matematica: ");

// Eliminar espacios y cambiar corchetes por parentesis
expresion = expresion.replace(/\s/g, "");
expresion = expresion.replace(/\[/g, "(");
expresion = expresion.replace(/\]/g, ")");

// Separar numeros y operadores
const tokens = expresion.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/]/g);

let pos = 0;

// Funcion para leer numeros y parentesis
function factor() {
    let signo = 1;

    while (tokens[pos] === "+" || tokens[pos] === "-") {
        if (tokens[pos] === "-") {
            signo *= -1;
        }
        pos++;
    }

    let valor;

    if (tokens[pos] === "(") {
        pos++;
        valor = sumaResta();

        if (tokens[pos] !== ")") {
            throw new Error("Falta cerrar un parentesis");
        }

        pos++;
    } else {
        valor = Number(tokens[pos]);

        if (tokens[pos] === undefined || isNaN(valor)) {
            throw new Error("Expresion incorrecta");
        }

        pos++;
    }

    return signo * valor;
}

// Multiplicacion y division
function multiplicacionDivision() {
    let resultado = factor();

    while (tokens[pos] === "*" || tokens[pos] === "/") {
        const operador = tokens[pos];
        pos++;

        const numero = factor();

        if (operador === "*") {
            resultado *= numero;
        } else {
            if (numero === 0) {
                throw new Error("No se puede dividir entre cero");
            }
            resultado /= numero;
        }
    }

    return resultado;
}

// Suma y resta
function sumaResta() {
    let resultado = multiplicacionDivision();

    while (tokens[pos] === "+" || tokens[pos] === "-") {
        const operador = tokens[pos];
        pos++;

        const numero = multiplicacionDivision();

        if (operador === "+") {
            resultado += numero;
        } else {
            resultado -= numero;
        }
    }

    return resultado;
}

// Calcular y mostrar resultado
try {
    if (!tokens || tokens.join("") !== expresion) {
        throw new Error("La expresion contiene caracteres invalidos");
    }

    let resultado = sumaResta();

    if (pos !== tokens.length) {
        throw new Error("Expresion matematica incorrecta");
    }

    console.log("Expresion ingresada:", expresion);
    console.log("Resultado final:", resultado);

} catch (error) {
    console.log("Error:", error.message);
}
