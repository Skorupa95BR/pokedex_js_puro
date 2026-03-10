const pokemonList = document.getElementById("pokemonList");
const loadMoreButton = document.getElementById("loadMoreButton");
const limit = 10;
let offset = 0;

function loadPokemonItens(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newHtml = pokemons
      .map(
        (pokemon) => `
        <li class="pokemon ${pokemon.type}" data-name="${pokemon.name}">
          <span class="number">#${pokemon.number}</span>
          <span class="name">${pokemon.name}</span>
          <div class="detail">
            <ol class="types">
              ${pokemon.types
                .map((type) => `<li class="type ${type}">${type}</li>`)
                .join("")}
            </ol>
            <img src="${pokemon.photo}" alt="${pokemon.name}"/>
          </div>
        </li>`
      )
      .join("");
    pokemonList.innerHTML += newHtml;
  });
};

  loadPokemonItens(offset, limit);

  loadMoreButton.addEventListener("click", () => {
    offset += limit;
    loadPokemonItens(offset, limit);
  });


document.getElementById('pokemonList').addEventListener('click', function (e) {
  const card = e.target.closest('.pokemon');
  if (card) {
    const pokemonName = card.getAttribute('data-name');
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
      .then(response => response.json())
      .then(data => {
        const abilities = data.abilities.map(a => a.ability.name).join(', ');
        const img = data.sprites.front_default;
        // height e weight já convertidos para metros e kg
        const height = (data.height / 10).toFixed(2) + ' m';
        const weight = (data.weight / 10).toFixed(2) + ' kg';
        showPokemonDetail({
          name: data.name,
          abilities,
          img,
          height,
          weight
        });
      });
  }
});

function showPokemonDetail({ name, abilities, img, height, weight }) {
  fetch(`https://pokeapi.co/api/v2/pokemon-species/${name}`)
    .then(response => response.json())
    .then(species => {
      const number = species.id.toString().padStart(3, '0');
      const genus = (species.genera.find(g => g.language.name === 'en') || {}).genus || '';
      const detailDiv = document.createElement('div');
      detailDiv.className = 'pokemon-detail-modal';
      detailDiv.innerHTML = `
        <div class="detail-header">
          <span class="detail-name">${name.charAt(0).toUpperCase() + name.slice(1)}</span>
          <span class="detail-number">#${number}</span>
        </div>
        <div class="detail-img-wrap">
          <img src="${img}" alt="${name}">
        </div>
        <div class="detail-tabs">
          <span class="tab active">About</span>
        </div>
        <div class="detail-about">
          <div><strong>Species:</strong> ${genus}</div>
          <div><strong>Height:</strong> ${height}</div>
          <div><strong>Weight:</strong> ${weight}</div>
          <div><strong>Abilities:</strong> ${abilities}</div>
        </div>
        <button class="detail-close" onclick="this.parentElement.remove()">Fechar</button>
      `;
      document.body.appendChild(detailDiv);
    });
}
