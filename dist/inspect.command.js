export function commandInspect(state, ...args) {
    const name = args[0];
    const { pokedex } = state;
    const pokemon = pokedex[name.toLowerCase()];
    if (!pokemon) {
        console.log("you have not caught that pokemon");
        return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
}
