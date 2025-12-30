import { ShallowLocations } from "./pokeAPI";
import { type State } from "./state";

export async function commandMap(state: State) {
    const { pokeAPI } = state;

    const shallowLocations = await pokeAPI.fetchLocations(
        state.nextLocationURL ?? undefined,
    );
    processLocations(state, shallowLocations);
}

export async function commandMapBack(state: State) {
    const { pokeAPI, previousLocationURL } = state;

    if (!previousLocationURL) return;
    const shallowLocations = await pokeAPI.fetchLocations(previousLocationURL);

    processLocations(state, shallowLocations);
}

function processLocations(state: State, shallowLocations: ShallowLocations) {
    for (const location of shallowLocations.results) {
        console.log(location.name);
    }
    state.nextLocationURL = shallowLocations.next;
    state.previousLocationURL = shallowLocations.previous;
}
