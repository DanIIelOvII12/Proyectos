
/* Has hecho una compra y sabes el precio del producto
y su iva. Haz un script que te calcule el precio total
que vas a pagar por tu compra. */
function compra(){ //Ejercicio 1
    n1 = parseInt(document.getElementById("producto").value)
    n2 = parseInt(document.getElementById("iva").value)

    resultado2 = document.getElementById("resultado2")
    texto2 = document.getElementById("resultxt2")

    iva = n1 * (n2/100)
    total = n1 + iva
    
    resultado2.value = total
    texto2.textContent = "Total a pagar: " + total
}

/* En una variable tienes el lado de un cuadrado, debes
escribir un programa que te calcule el área y el 
perímetro del cuadrado. */
function areaPerimetro(){ //Ejercicio 2
    n1 = parseFloat(document.getElementById("cuadrado").value)

    resArea = document.getElementById("resultado3.1")
    resPerimetro = document.getElementById("resultado3.2")

    txtArea = document.getElementById("resultxt3.1")
    txtPerimetro = document.getElementById("resultxt3.2")

    area = n1 * n1
    perimetro = n1 * 4

    resArea.value = area
    resPerimetro.value = perimetro

    txtArea.textContent = "Área: " + area
    txtPerimetro.textContent = "Perímetro: " + perimetro
}

/* En este script debes pedir al usuario un número de 
dos dígitos y debes devolver el número de unidades y 
de decenas, o sea, cada dígito del número. Usa solo 
operaciones aritméticas.*/
function unidadesDecenas(){ //Ejercicio 3
    n1 = parseInt(document.getElementById("decena").value)

    resUnidad = document.getElementById("resultado4.1")
    resDecena = document.getElementById("resultado4.2")

    txtUnidad = document.getElementById("resultxt4.1")
    txtDecena = document.getElementById("resultxt4.2")

    unidad = n1 % 10
    decena = (n1 - unidad) / 10

    resUnidad.value = unidad
    resDecena.value = decena

    txtUnidad.textContent = "Unidad: " + unidad
    txtDecena.textContent = "Decena: " + decena
}

/*Una tortilla de patatas lleva 200 gramos de patatas por
persona. Por cada kilo de patatas se necesitan 5 huevos 
y 300 gramos de cebolla. Escribe un script que dado el 
número de comensales calcule las cantidades de ingredientes 
necesarias. */
function ingrediente(){ //Ejericio 4
    personas = parseInt(document.getElementById("personas").value)
    resultado1 = document.getElementById("resultado5")
    resultado2 = document.getElementById("resultado5.1")
    resultado3 = document.getElementById("resultado5.2")

    papas = personas * 200
    kg = papas/1000
    huevos = kg * 5
    cebolla = kg * 300

    resultado1.innerHTML = "Papas: " + papas + "g"
    resultado2.innerHTML = "Huevos: " + huevos
    resultado3.innerHTML = "Cebollas: " + cebolla + "g"
}

/*Juego de adivinar el numero entre 0 y 100, al final debe
mostrar el numero de intentos y los números ingresados, el
usuario tiene un máximo de 15 intentos los cuales se deben
mostrar en cuenta regresiva; adicional dar pistas si el 
numero ingresado es mayor o menor al que se debe adivinar. */

//Ejericico 5
numeroSecreto = Math.floor(Math.random() * 101);
intentos = 15;
historial = [];

function reiniciar(){
    numeroSecreto = Math.floor(Math.random() * 101);
    intentos = 15;
    historial = [];

    document.getElementById("resultado6").value = "";
    document.getElementById("resultxt6").innerHTML = "Juego reiniciado";
    document.getElementById("btnAdivinar").disabled = false;
}

function adivinar(){
    
    num = parseInt(document.getElementById("adivinar").value);
    resultado1 = document.getElementById("resultado6");
    resultado2 = document.getElementById("resultxt6");

    historial.push(num);
    intentos--;

    if (num == numeroSecreto) {
        resultado1.value = "Gano :)";
        resultado2.innerHTML = "Adivinaste el número " + numeroSecreto + "<br>" + "Intentos usados: " + (15 - intentos) + "<br>" + "Numeros ingresados: " + historial
        document.getElementById("btnAdivinar").disabled = true;
        return;
    }

    if (intentos == 0) {
        resultado1.value = "Perdiste";
        resultado2.innerHTML = "El número era " + numeroSecreto + "<br>" + "Numeros ingresados: " + historial
        document.getElementById("btnAdivinar").disabled = true;
        return;
    }

    if (num < numeroSecreto) {
        resultado1.value = "El numero es MAYOR";
    } else {
        resultado1.value = "El numero es MENOR";
    }

    resultado2.innerHTML = "Intentos restantes: " + intentos + "<br>" + "Numeros ingresados: " + historial    
}

/*Serie Fibonacci donde el usuario decide el
 numero de secuencias a mostrar. */
function fibonacci(){ //Ejercicio 6
    x = 0
    y = 1
    z = 1
    n = parseInt(document.getElementById("fibonacci").value)

    serie = "0 1 "

    resultado1 = document.getElementById("resultado7");
    resultado2 = document.getElementById("resultxt7");

    for(i = 1; i< n; i++){
        z = x + y;
        serie = serie + z + " "
        x = y
        y = z
    }

    resultado1.value = serie;
    resultado2. innerHTML = "Resultado: <br>" + serie;
}

/*Realizar programa; Introducción de 2 números y el ordenador 
indica cual es el mayor o si son iguales. */
function mayorMenor(){ //Ejercicio 7

    n1 = parseInt(document.getElementById("mayMen").value)
    n2 = parseInt(document.getElementById("menMay").value)

    resultado1 = document.getElementById("resultado8");
    resultado2 = document.getElementById("resultxt8");

    if(n1 == n2){
        resultado1.value = n1 + " igual a" + n2;
        resultado2.innerHTML = "El numero " + n1 + " es igual que " + n2;
    }
    else if(n1 > n2){
        resultado1.value = n1 + ">" + n2;
        resultado2.innerHTML = "El numero " + n1 + " es mayor que " + n2;
    }
    else{
        resultado1.value = n2 + ">" + n1;
        resultado2.innerHTML = "El numero " + n2 + " es mayor que " + n1;
    }


}

/*Realizar programa que calcule el factorial de un 
número entero no negativo ingresado por el usuario. */
function factorial(){ //Ejercicio 8


    nFacto = parseInt(document.getElementById("numFactorial").value)

    resultado1 = document.getElementById("resultado9");
    resultado2 = document.getElementById("resultxt9");

    facto = 1
    proceso = " "
    for(i = nFacto; i >= 1; i--){
        facto = facto * i
        proceso = proceso + i
        if(i > 1){
            proceso = proceso + " * "
        }
    }
    
    resultado1.value = facto
    resultado2.innerHTML = "Resultado: " + proceso + " = " + facto
}

/* Escribe un programa que solicite al usuario dos números
y luego muestre todos los números múltiplos de 6 que hay 
entre esos dos números, incluyendo los extremos. */
function multiplo(){ //Ejercicio 9


    n1 = parseInt(document.getElementById("multiplo1").value)
    n2 = parseInt(document.getElementById("multiplo2").value)

    resultado1 = document.getElementById("resultado10")
    resultado2 = document.getElementById("resultxt10")

    cant = 0
    multiplos = ""

    if(n1 > n2){
        temp = n1
        n1 = n2
        n2 = temp
    }
    for(i = n1; i <= n2; i++){
        if(i % 6 == 0){
            cant++;
            multiplos = multiplos + i + " "
        }
    }

    resultado1.value = "Tiene " + cant + " multiplos"
    resultado2.innerHTML = "Multiplos del " + n1 + " al " + n2 + " Son: <br>" + multiplos
}

/* Crear un programa que genere un arreglo con 20 números entre
0 y 100, muestre este arreglo y luego cree 2 arreglos adiciones 
donde se separan pares de impares.*/
function tresArreglos(){ //Ejercicio 10
    num = []
    par = []
    impar = []

    resultado1 = document.getElementById("resultado11")
    resultado2 = document.getElementById("resultxt11")
    resultadoImpar = document.getElementById("resultxtImpar")
    resultadoPar = document.getElementById("resultxtPar")

    for(i = 0; i < 20; i++){

        numAletorio = Math.floor(Math.random() * 101);
        num.push(numAletorio)

        if(numAletorio % 2 == 0){
            par.push(numAletorio)
        }
        else{
            impar.push(numAletorio)
        }
    }

    resultado2.innerHTML = "Arreglo aleatorio generado: " + num + "<br>";
    resultadoPar.innerHTML = "Los numeros pares son: " + par + "<br>";
    resultadoImpar.innerHTML = "Los numeros impares son: " + impar + "<br>"
}

/*Crear un programa que genere un arreglo con 10 números 
entre 10 y 20, lo muestre y luego elimine los múltiplos 3 
mostrando como quedaría el arreglo modificado. */
function borrarMultiplo(){ //Ejercicio 11
    
    generar = []
    multiploTres =[]

    resultado2 = document.getElementById("resultxt12")
    resultadoMultTres = document.getElementById("resultxtBorrar")

    for(i = 0; i<10; i++){
        numAletorio = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
        generar.push(numAletorio)

        if(numAletorio % 3 != 0){
            multiploTres.push(numAletorio)
        }
    }

    resultado2.innerHTML = "Arreglo aleatorio generado: " + generar
    resultadoMultTres.innerHTML = "Arreglo sin multiplo de 3: " + multiploTres
}

/*Dados los 3 lados de un triangulo estimar su área, y determinar
si es equilátero, isósceles o escaleno. */
function triangulo(){ //Ejercicio 12
    a = parseFloat(document.getElementById("lado1").value)
    b = parseFloat(document.getElementById("lado2").value)
    c = parseFloat(document.getElementById("lado3").value)

    resultado1 = document.getElementById("resultado13")
    resultado2 = document.getElementById("resultxt13")

    if(a + b <= c || a + c <= b || b + c <= a){
        resultado1.value = "No es triángulo"
        resultado2.innerHTML = "Los lados no cumplen la condición"
        return
    }

    tipo = ""
    if(a == b && b == c){
        tipo = "Equilátero"
    }
    else if(a == b || a == c || b == c){
        tipo = "Isósceles"
    }
    else{
        tipo = "Escaleno"
    }
    heron = (a + b + c) / 2
    area = Math.sqrt(heron * (heron - a) * (heron - b) * (heron - c))

    resultado1.value = tipo
    resultado2.innerHTML = "Área: " + area.toFixed(2)
}

/*Crear un arreglo con n palabras, generar un nuevo 
arreglo con la cantidad de caracteres de cada palabra
y por ultimo determinar de cuantos caracteres seria 
la oración con estas palabras. */
function oracion(){// Ejercicio 13

    cantidad = []
    frase = []

    frase = document.getElementById("palabra").value
    resultado1 = document.getElementById("resultado14")
    resultado2 = document.getElementById("resultxt14")

    frase = frase.split(" ")
    totalFrase = 0
    for(i = 0; i<frase.length; i++){
        cantidad.push(frase[i].length)
        totalFrase = totalFrase + frase[i].length
    }

    resultado1.value = "Total: "+ totalFrase
    resultado2.innerHTML = "Cantidad de letras por palabra: " + cantidad

}

/*Generar un arreglo con 10 números, generar 2 nuevos arreglos, con 
uno invertir su contenido de manera algorítmica y el otro con 
el uso de la función (reverse) */
function invertir(){ //Ejercicio 14 
    original = []
    inverso = []
    invertidoReverse = []

    resultado1 = document.getElementById("arregloOriginal")
    resultado2 = document.getElementById("arregloAlgoritmo")
    

    for(i = 0; i<10; i++){
        num = Math.floor(Math.random() * 100)
        original.push(num)
    }

    for(i = original.length - 1; i >= 0; i--){
        inverso.push(original[i])
    }
    invertidoReverse = original.slice().reverse()

    resultado1.innerHTML = "Original: " + original
    resultado2.innerHTML = "Invertido (algortimico): " + inverso + "<br><br>" +"Invertido (reverse): " + invertidoReverse
}

/*Realizar calculadora básica, donde el usuario decide la operación
a realizar mediante input type radio */
function calculadora(){ //Ejercicio 15

    n1 = parseFloat(document.getElementById("numCalculadora1").value)
    n2 = parseFloat(document.getElementById("numCalculadora2").value)

    resultado1 = document.getElementById("resultado15")
    resultado2 = document.getElementById("resultxt15")

    operacion = document.querySelector('input[name="operacion"]:checked')

    if(!operacion){
        resultado1.value = "Seleccione operación"
        return
    }

    res = 0

    if(operacion.value == "suma"){
        res = n1 + n2
    }
    else if(operacion.value == "resta"){
        res = n1 - n2
    }
    else if(operacion.value == "multi"){
        res = n1 * n2
    }
    else if(operacion.value == "div"){
        if(n2 == 0){
            resultado1.value = "Error"
            resultado2.innerHTML = "No se puede dividir por 0"
            return
        }
        res = n1 / n2
    }

    resultado1.value = res
    resultado2.innerHTML = "Resultado: " + res
}

