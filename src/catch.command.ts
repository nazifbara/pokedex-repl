import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
    const { pokeAPI, pokedex } = state;

    const pokemon = await pokeAPI.fetchPokemon(args[0]);
    const { name, base_experience } = pokemon;

    console.log(`Throwing a Pokeball at ${name}...`);

    const MAX_XP = 600;

    const catchChance = Math.pow(1 - base_experience / MAX_XP, 2);

    if (catchChance < 0) {
        throw Error(`MAX_XP overflow: ${base_experience} > ${MAX_XP}`);
    }

    const roll = Math.random();

    if (roll < catchChance) {
        pokedex[name.toLowerCase()] = pokemon;
        console.log(`${name} was caught!`);
    } else {
        console.log(`${name} escaped!`);
    }
}
