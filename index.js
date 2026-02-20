async function loadApi(params) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/`);
    const data = await response.json();
    const detalles = await Promise.all(data.results.map(pokemon => fetch(pokemon.url).then(res => res.json())));
    console.log(detalles);
    detalles.forEach(pokemon => {
       var imagen = pokemon.sprites.other.dream_world.front_default;
         createCard(pokemon, imagen);
    });
}
const pokemonContainer = document.getElementById('poke-container');
function createCard(pokemon, imagen) {
    const card = document.createElement('div');
    card.classList.add('poke-card');
    card.innerHTML = `
       <div class="poke-img">
                        <img src="${imagen}" alt="${pokemon.name}">
                    </div>
                    <div class="poke-info">
                        <h3 id="poke-name">${pokemon.name}</h3>
                        <p id="poke-id">${pokemon.id}</p>
                        <p id="poke-type">${pokemon.types[0].type.name}</p>
        </div>
    `;
    pokemonContainer.append(card);
}
function clearContainer() {
    pokemonContainer.innerHTML = '';
}
clearContainer();
loadApi();