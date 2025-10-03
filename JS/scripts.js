let contador = 1;
document.getElementById('radio1').checked = true;

function correImagem(){
    contador++;
    if(contador>4){
        contador= 1;
    }
    document.getElementById('radio'+contador).checked=true;
}

setInterval(()=>{
    correImagem();
},3000);