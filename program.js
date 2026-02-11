//Crear un objeto JS a partir deun objet del DOM, especialmente a los que se encuentran en el body

miDivision= document.getElementById("div1")
miDivision2= document.getElementById("div2")

miDivision.textContent= "Hola Cabezona"
miDivision2.textContent= "Tu me amas "

miBoton = document.getElementById("myButton")
miBoton2 = document.getElementById("myButton2")

miBoton.addEventListener("click", ()=> { alert("AyyyyAyyyy")}) // funcion flecha
miBoton2.addEventListener("mouseenter", ()=> {
    miBoton2.style.opacity="0"
 })
miBoton2.addEventListener("mouseleave", ()=> {
    miBoton2.style.opacity="100"
 })
 
 // funcion flecha
//function demo(){
   // alert("AyyyyAyyyy")
//}
// funciones callback: una funcion que oasa como parametro de otra funcion 