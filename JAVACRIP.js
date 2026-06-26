// Captura de elementos del DOM
const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");
const pokemonInput = document.getElementById("pokemon");

// Evento del botón
btnBuscar.addEventListener("click", buscarPokemon);

// También busca al presionar Enter
pokemonInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        buscarPokemon();
    }
});

async function buscarPokemon() {

    const nombrePokemon = pokemonInput.value.trim().toLowerCase();

    if (nombrePokemon === "") {
        resultado.innerHTML = `
            <div class="card">
                <h3>⚠️ Atención</h3>
                <p>Escribe el nombre de un Pokémon.</p>
            </div>
        `;
        return;
    }

    resultado.innerHTML = "<p>Cargando Pokémon...</p>";

    try {

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`);

        if (!response.ok) {
            throw new Error("Pokémon no encontrado.");
        }

        const data = await response.json();

        const tipos = data.types
            .map(tipo => tipo.type.name)
            .join(", ");

        const habilidades = data.abilities
            .map(habilidad => habilidad.ability.name)
            .join(", ");

        resultado.innerHTML = `
            <div class="card">

                <h2>${data.name.toUpperCase()}</h2>

                <img src="${data.sprites.front_default}" alt="${data.name}">

                <p><strong>Número:</strong> #${data.id}</p>

                <p><strong>Altura:</strong> ${data.height}</p>

                <p><strong>Peso:</strong> ${data.weight}</p>

                <p><strong>Tipo:</strong> ${tipos}</p>

                <p><strong>Habilidades:</strong> ${habilidades}</p>

            </div>
        `;

    } catch (error) {

        resultado.innerHTML = `
            <div class="card">
                <h3>❌ Error</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}