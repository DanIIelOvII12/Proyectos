function numero(l){
    t = 0
    for(i = 0; i < l; i++){
        nota = parseInt(prompt("Ingrese nota: ",i+1))
        t = nota + t;
        console.log("Nota ingresada"+nota)
    }
    console.log("La nota definitiva es: "+(t/l))
}
n = parseInt(prompt("Ingrese numeros deseados: "))
numero(n);

