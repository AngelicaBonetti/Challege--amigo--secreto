
let amigos = [];

function agregarAmigo() {
    const nombreAmigo = document.getElementById("textAmigo").value.trim();
    if (validarNombreAmigo(nombreAmigo)) {
        amigos.push(nombreAmigo);
        document.getElementById("textAmigo").value = "";
        agregarEnLista();
        document.getElementById("textAmigo").focus();
  } else {
    alert("Por favor, ingrese un nombre.");
  }
}

function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Se deben ingresar mas de 2 nombres para realizar el sorteo");
    return;
  }

  /*
  alert("El amigo secreto es: " + nombreSorteado);*/
  const indice = Math.floor(Math.random() * amigos.length);
  const nombreSorteado = amigos[indice]; 
  mostrarSorteado(nombreSorteado);
  reiniciarSorteo();
}


function validarNombreAmigo(amigo) {
    if (amigo === "") {
          return false;
        } else{
            return true; 
        }
}

function validarLista() {
    if (amigos.length === 0 ){
        return false;
    } else {
        return true;
    }
}

function generarNumeroRandom() {
  return Math.floor(Math.random() * amigos.length);
}


function agregarEnLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  for (let index = 0; index < amigos.length; index++) {
    lista.innerHTML += `<li>${amigos[index]}</li>`;
  }
}

function mostrarSorteado(amigo) {
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>El amigo sorteado es ${amigo}.</li>`;
}


function mostrarLista(){
    const lista= document.getElementById("listaAmigos");
    lista.innerHTML= "";
}

function reiniciarSorteo(){
    amigos = [];
    mostrarLista();
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("textAmigo").value = "";
    document.getElementById("textAmigo").focus();
}

