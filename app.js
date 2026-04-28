function saludar(){
console.log("hola")
}


function darkMode (){
console.log("SE ACTIVO EL DARK MODE")
document.body.classList.toggle("dark")
}

function cambio(){
console.log("cambio activo")
document.getElementById("titulo").innerHTML = "CAMBIO"
}





async function obtenerPokemon(){
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    const datos = await respuesta.json()
    console.log(`NOMBRE: ${datos.name}
    IMAGEN: ${datos.sprites.front_default}
ALTURA: ${datos.height} mts
PESO: ${datos.weight} kg
`)
document.getElementById("resultado").innerHTML =`
<h2>${datos.name}</h2>
<img src="${datos.sprites.front_default}" />
<p>Altura: ${datos.height} FTS</p>
<p>Peso: ${datos.height} KG </p>
`
}