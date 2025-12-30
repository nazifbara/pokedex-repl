import { State } from "./state.js";

export function startREPL(state: State) {
    const { rl, commandRegistry } = state;
    rl.prompt();
    rl.on("line", async (line) => {
        if (line === "") {
            rl.prompt();
            return;
        }
        const input = cleanInput(line);
        const [commandInput, ...commandArgs] = input;
        const command = commandRegistry[commandInput];
        try {
            if (!command) {
                console.log("Unknown command");
                rl.prompt();
            } else {
                await command.callback(state, ...commandArgs);
            }
        } catch (e) {
            console.log(e);
        }

        rl.prompt();
    });
}

export function cleanInput(input: string): string[] {
    return input
        .trim()
        .toLowerCase()
        .split(" ")
        .filter((input) => input !== "");
}
