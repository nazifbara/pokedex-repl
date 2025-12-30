import { type State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
    const { pokeAPI } = state;
    if (args.length === 0) {
        console.log("Area not provided");
        return;
    }

    console.log(`Exploring ${args[0]}...`);
    const location = await pokeAPI.fetchLocation(args[0]);

    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}
