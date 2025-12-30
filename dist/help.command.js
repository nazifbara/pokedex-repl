export function commandHelp({ commandRegistry }) {
    console.log(`Welcome to the Pokedex!\nUsage:\n`);
    for (const command in commandRegistry) {
        console.log(`${command}: ${commandRegistry[command].description}`);
    }
}
