var butoni1 = document.getElementById('btn1')
var butoni2 = document.getElementById('btn2')

var teksti = document.getElementById('text1')

butoni1.onclick = function (){

    teksti.style.color = "red";
    teksti.style.backgroundColor = "lightblue";
    teksti.style.fontSize = "100px";
    teksti.style.padding = "20px";
}

butoni2.onclick = function (){
    teksti.style.display="none"
}