function tabla(num_soli, limite){
    for(i = 1; i <= limite; i++){
        guardar = num_soli*i
        if(guardar % 2 == 0){
            console.log(num_soli+" * "+i+" = "+guardar+ " Par")
        }
        else{
            console.log(num_soli+" * "+i+" = "+guardar+ " Impar")
        }
    }
}
num = parseInt(prompt("Ingrese numero para sacar la tabla de multiplicar"))
lim = parseInt(prompt("Ingrese el limite: "))
tabla(num , lim);



