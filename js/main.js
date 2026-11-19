let nota = 0;
let contador = 0;
const NOMBRE = prompt("Ingrese su nombre");
const MATERIA = prompt("Ingrese el nombre de la materia");


let calcular = true;
while(calcular){
    nota = parseFloat(prompt("Ingrese su nota (Parcial, Trabajo práctico, etc)")) + nota;
    contador = contador + 1;

    let continuar = prompt("¿Desea ingresar otra nota? (si/no)").toLowerCase();

    if(continuar == "no"){
        calcular = false;
    }
}

let promedio = (nota / contador).toFixed(2);
console.log(promedio);

if(promedio >= 7){
    alert(NOMBRE + ", Tu promerdio es: " + promedio + ". Promocionaste la materia de " + MATERIA + ".");
}else if(promedio >= 4 && promedio <= 6.99){
    alert(NOMBRE + ", Tu promerdio es: " + promedio + ". deberas rendir final en la materia de " + MATERIA + ".");
}else{
    alert(NOMBRE + ", Tu promerdio es: " + promedio + ". Desaprobaste la materia de " + MATERIA + ".");
}