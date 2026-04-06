color=["green", "blue", "red", "chocolate"]
indice = 0
function cambiarColor(){

    document.body.style.backgroundColor = color[indice]
    indice++
    if(indice >= color.length)
        indice = 0
}


function saludar(){
    nom = document.getElementById("name").value
    ape = document.getElementById("ape").value
    console.log("Bunas tardes "+nom+" "+ape)
}