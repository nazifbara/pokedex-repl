export async function commandMap(state) {
    const { pokeAPI } = state;
    const shallowLocations = await pokeAPI.fetchLocations(state.nextLocationURL ?? undefined);
    processLocations(state, shallowLocations);
}
export async function commandMapBack(state) {
    const { pokeAPI, previousLocationURL } = state;
    if (!previousLocationURL)
        return;
    const shallowLocations = await pokeAPI.fetchLocations(previousLocationURL);
    processLocations(state, shallowLocations);
}
function processLocations(state, shallowLocations) {
    for (const location of shallowLocations.results) {
        console.log(location.name);
    }
    state.nextLocationURL = shallowLocations.next;
    state.previousLocationURL = shallowLocations.previous;
}
