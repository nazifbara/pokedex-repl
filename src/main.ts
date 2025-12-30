import { startREPL } from "./repl.js";
import { initialState } from "./state.js";

function main() {
    startREPL(initialState());
}

main();
