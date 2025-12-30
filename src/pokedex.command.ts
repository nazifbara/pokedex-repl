import { State } from "./state";

export function commandPokedex(state: State) {
    console.log("Your Pokedex:");
    for (const key in state.pokedex) {
        console.log(`- ${key}`);
    }
}
