var butoni1 = document.getElementById('btn1')
var butoni2 = document.getElementById('btn2')
var butoni3 = document.getElementById('btn3')
var butoni4 = document.getElementById('btn4')

butoni1.onclick = function()
{
    alert("hello from digital school")
}

butoni2.onmouseover = function(){
    alert("hello form on mouse over butoni 2")
}

butoni3.onmouseleave = function(){
    alert("hello form on mouse leave butoni 3")
}

butoni4.onmousewheel = function(){
    alert("hello from on mouse wheel butoni 4 ")
}