
let y=200
let x=200


// DETECTAR TECLAS
document.addEventListener("keydown", controlteclas)
function controlteclas(e){
    console.log(e.key)
    let tecla=e.key
    if(tecla == "ArrowUp") {
        y= y-5
        console.log("Arriba")
        console.log(y)
        document.querySelector(".coco").style.top=y+"px"
    }
    if(tecla == "ArrowDown") {
        y=y+5
        console.log("Abago")
        console.log(y)
        document.querySelector(".coco").style.top=y+"px"
    }
    if(tecla == "ArrowLeft") {
        console.log("Izquierda")
        x=x-5
        console.log(x)
        document.querySelector(".coco").style.left=x+"px"
    }
    if(tecla == "ArrowRight") {
        console.log("Derecha")
        x=x+5
        console.log(x)
        document.querySelector(".coco").style.left=x+"px"
    }
}

