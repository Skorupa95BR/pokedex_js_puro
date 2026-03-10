# Pokedex

Este é um projeto de Pokedex desenvolvido inteiramente com **JavaScript puro** (Vanilla JS), sem o uso de frameworks ou bibliotecas externas para a lógica principal. O objetivo deste projeto é treinar e demonstrar conhecimentos em manipulação de DOM, consumo de APIs REST, organização de código e estilização com CSS puro.

## Funcionalidades
- Listagem dinâmica de Pokémons utilizando a [PokéAPI](https://pokeapi.co/)
- Paginação com botão "Load more pokemons..."
- Exibição de detalhes do Pokémon ao clicar em um card, incluindo:
  - Nome, número, imagem, tipos, espécie, altura, peso e habilidades
  - Modal estilizado inspirado em apps modernos
- Responsivo e com visual agradável

## Tecnologias Utilizadas
- HTML5
- CSS3 (incluindo Grid e Flexbox)
- **JavaScript puro** (Vanilla JS)

## Como rodar o projeto
1. Clone este repositório:
   ```bash
   git clone <url-do-repo>
   ```
2. Abra o arquivo `index.html` em seu navegador.
3. Pronto! Não é necessário nenhum servidor ou dependência extra.

## Estrutura do Projeto
```
index.html
assets/
  css/
    global.css
    pokedex.css
  js/
    main.js
    poke-api.js
    pokemon-model.js
```

## Observações
- Todo o código JavaScript foi escrito sem frameworks (como React, Vue, Angular) ou bibliotecas (como jQuery), para reforçar o domínio dos conceitos fundamentais da linguagem e do DOM.
- O projeto consome dados em tempo real da PokéAPI.

---
Sinta-se à vontade para usar este projeto como referência de estudos ou em seu portfólio!