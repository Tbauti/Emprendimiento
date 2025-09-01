lista= [

]
let listaProductos = [
    { nombre: "Adidas F50 Blanco", precio: 550000 },
    { nombre: "Adidas F50 Lila", precio: 350000 },
    { nombre: "Adidas Predator", precio: 590000 },
    { nombre: "Adidas Goletto", precio: 610000 },
    { nombre: "Nike Phanton", precio: 690000 },
    { nombre: "Nike Phanton B", precio: 600000 },
    { nombre: "Nike Mercurial", precio: 700000 },
    { nombre: "Nike Vapor", precio: 400000 },
    { nombre: "Puma Future", precio: 250000 },
    { nombre: "Puma Blanco", precio: 225000 },
    { nombre: "Puma Ultra", precio: 390000 },
    { nombre: "Topper Artis", precio: 190000 },

];

function añadirProducto(id){
    let producto = listaProductos[id]
    let carrito = JSON.parse(localStorage.getItem('carrito')) || []
    carrito.push(producto)
    localStorage.setItem('carrito', JSON.stringify(carrito))
    alert(producto.nombre + " añadido al carrito.");
    mostrarCarrito()
}

function mostrarCarrito(){
    let carrito = JSON.parse(localStorage.getItem('carrito')) || []
    document.getElementById("carrito").innerHTML = ""
    let total = 0
    for (let i = 0; i <carrito.length; i++) {  
        document.getElementById("carrito").innerHTML += "<p>" + carrito[i].nombre +" $ "+carrito[i].precio + "</p>" 
        total += carrito[i].precio
    }

    document.getElementById("carrito").innerHTML += "<p>"+ "Total:" +total+"</p>" 
}


function Palert() {
    alert("Se añadio correctamente al carrito");
}
function vaciarCarrito() {
    alert("Se Vacio todo el carrito");
    localStorage.removeItem('carrito');
    mostrarCarrito();
}
if (document.body.contains(document.getElementById("items-carrito"))) {
    window.onload = mostrarCarrito;
}







var usuario = localStorage.getItem("usuario")
var rec = JSON.parse(usuario)

var persona = {
    "nombre": "",
    "apellido": ""
}

document.getElementById("mensaje").innerHTML = "Hola " + rec.nombre + " "+rec.apellido

function iniciarsesion(){
    persona.nombre = document.getElementById("usuario").value
    persona.apellido = document.getElementById("contra").value

    localStorage.setItem("usuario", JSON.stringify(persona));

    window.location.href = "index.html"
}


var Calle;
var Numero;
var ciudad;

function LeerDatos(){
    Calle = document.getElementById("Calle").value
    Numero = parseInt(document.getElementById("Numero").value)
    ciudad = document.getElementById("ciudad").value
    alert("Se añadio la ubicacion correctamente");


}   