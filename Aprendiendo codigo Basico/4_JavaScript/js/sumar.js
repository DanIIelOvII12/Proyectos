function sumar(){
    n1 = parseInt(document.getElementById("num1").value)
    n2 = parseInt(document.getElementById("num2").value)
    suma = n1+n2
    //mostrar en input
    document.getElementById("resultado").value=suma
    //mostrar en h1
    texto = document.getElementById("resultxt").textContent
    document.getElementById("resultxt").textContent=texto+suma
}







