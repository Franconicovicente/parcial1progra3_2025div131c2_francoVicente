/*
###########
Ejercicio 1
###########
*/

// Creacion Array frutas
let frutas = [
  { id: 1, nombre: "Anana", precio: 3000, ruta_img: "img/anana.jpg" },
  { id: 2, nombre: "Arandano", precio: 5000, ruta_img: "img/arandano.jpg" },
  { id: 3, nombre: "Banana", precio: 1000, ruta_img: "img/banana.jpg" },
  { id: 4, nombre: "Frambuesa", precio: 4000, ruta_img: "img/frambuesa.png" },
  { id: 5, nombre: "Frutilla", precio: 3000, ruta_img: "img/frutilla.jpg " },
  { id: 6, nombre: "Kiwi", precio: 2000, ruta_img: "img/kiwi.jpg " },
  { id: 7, nombre: "Mandarina", precio: 800, ruta_img: "img/mandarina.jpg" },
  { id: 8, nombre: "Manzana", precio: 1500, ruta_img: "img/manzana.jpg" },
  { id: 9, nombre: "Naranja", precio: 9000, ruta_img: "img/naranja.jpg" },
  { id: 10, nombre: "Pera", precio: 2500, ruta_img: "img/pera.jpg" },
  {
    id: 11,
    nombre: "Pomelo-Amarillo",
    precio: 2000,
    ruta_img: "img/pomelo-amarillo.jpg",
  },
  {
    id: 12,
    nombre: "Pomelo-Rojo",
    precio: 2000,
    ruta_img: "img/pomelo-rojo.jpg",
  },
  { id: 13, nombre: "Sandia", precio: 10000, ruta_img: "img/sandia.jpg" },
];

/*
###########
Ejercicio 2
###########
*/

// Creacion de la funcion datos del alumno
function imprimirDatosAlumno() {
  let alumno = {
    nombre: "Franco",
    dni: 46745335,
    apellido: "Vicente",
  };

  console.log(
    `Alumno: ${alumno.nombre} ${alumno.apellido} - Dni: ${alumno.dni}`
  );

  let nav = document.getElementById("menu");
  nav.textContent = `${alumno.nombre} ${alumno.apellido}`;
}

// function init y luego lo llamo cuando cargue la pagina
function init() {
  imprimirDatosAlumno();
  mostrarFrutas(frutas); // Funcion agregada al init()
  mostrarCarrito(); // Carrito guardado apenas empieza el html.
  actualizarInfoCarrito();
}

window.onload = init;

/*
###########
Ejercicio 3
###########
*/

let listaFrutas = document.getElementById("listaFrutas");
let cartaFrutas = "";

function mostrarFrutas(array) {
  cartaFrutas = "";

  array.forEach((frutas) => {
    cartaFrutas += `
      <div class="card-producto">
      <img src="${frutas.ruta_img}" alt="">
      <h3>${frutas.nombre}</h3>
      <p>$${frutas.precio}</p>
      <button onclick="agregarACarrito(${frutas.id})">Agregar al carrito</button>
      </div> 
      `;
  });
  listaFrutas.innerHTML = cartaFrutas;
}

/*
###########
Ejercicio 4
###########
*/

let barraFrutas = document.getElementById("barraBusqueda");

barraFrutas.addEventListener("keyup", function () {
  let valorBusqueda = barraFrutas.value;
  let productosFiltrados = frutas.filter(
    (fruta) => fruta.nombre.toLowerCase().includes(valorBusqueda) //Para poder buscar todo en minusculas
  );
  mostrarFrutas(productosFiltrados);
});

/*
###########
Ejercicio 5 y 6 localStorage
###########
*/
let carrito = JSON.parse(localStorage.getItem("carrito")) || []; //Si hay un carrito guardado lo usa, y si no crea uno nuevo
let objetosCarrito = document.getElementById("elementos");

function guardarCarrito() {
  //Para el localStorage
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarACarrito(id) {
  let productoSeleccionado = frutas.find((fruta) => fruta.id === id);
  carrito.push(productoSeleccionado);
  console.log("Carrito: ", carrito); // Carrito mostrado en el log
  guardarCarrito(); // Al agregar algo al carrito, queda guardado
  actualizarInfoCarrito();
  mostrarCarrito();
}

function mostrarCarrito() {
  // Funcionalidad de mostrar carrito
  cartaCarrito = "";
  carrito.forEach((producto, i) => {
    cartaCarrito += `
        <li class="bloque-item">
            <p class="nombre-item">${producto.nombre} - $${producto.precio}</p>
            <button class="boton-eliminar" onclick="eliminarProducto(${i})">Eliminar</button>
        </li>
        `;
  });

  objetosCarrito.innerHTML = cartaCarrito;
}

function eliminarProducto(indice) {
  carrito.splice(indice, 1);
  guardarCarrito(); // Al eliminar algo al carrito, queda guardado
  actualizarInfoCarrito();
  mostrarCarrito();
}

/*
###########
Ejercicio 7
###########
*/

let contadorCarrito = document.getElementById("contadorCarrito");
let totalCarrito = document.getElementById("totalCarrito");

function actualizarInfoCarrito() {
  // Contador de productos
  contadorCarrito.textContent = `Carrito: ${carrito.length} producto${
    carrito.length !== 1 ? "s" : ""
  }`; // Condicion para estetica, si hay mas de 1 producto le agrega la S.

  // Total de precios
  let total = carrito.reduce((acumulador, item) => acumulador + item.precio, 0);
  totalCarrito.textContent = `Total: $${total}`;

  // Si no hay productos, limpiar carrito y total
  if (carrito.length === 0) {
    totalCarrito.textContent = `Total: $0`;
  }
}

/*
###########
Ejercicio 8
###########
*/

let botonOrdenNombre = document.getElementById("ordenNombre");
let botonOrdenPrecio = document.getElementById("ordenPrecio");

botonOrdenNombre.addEventListener("click", () => {
  // No modifica el array original, sino que crea uno nuevo para poder mostrarlo ordenado
  let frutasOrdenadas = [...frutas].sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );
  mostrarFrutas(frutasOrdenadas);
});

botonOrdenPrecio.addEventListener("click", () => {
  let frutasOrdenadas = [...frutas].sort((a, b) => a.precio - b.precio);
  mostrarFrutas(frutasOrdenadas);
});

/*
###########
Ejercicio 9
###########
*/

let botonVaciar = document.getElementById("vaciarCarro");

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
  actualizarInfoCarrito();
}

//Una vez que le da click a vaciar carrito, se reinicia el array, y se guarda en el localstorage, se muestra y se actualiza la info.
botonVaciar.addEventListener("click", vaciarCarrito);
