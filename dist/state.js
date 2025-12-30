import { createInterface } from "readline";
import { stdin, stdout } from "node:process";
import { commandExit } from "./exit.command.js";
import { commandHelp } from "./help.command.js";
import { PokeAPI } from "./pokeAPI.js";
import { commandMap, commandMapBack } from "./map.command.js";
import { commandExplore } from "./explore.command.js";
import { commandCatch } from "./catch.command.js";
import { commandInspect } from "./inspect.command.js";
import { commandPokedex } from "./pokedex.command.js";
export function initialState() {
    return {
        rl: createInterface({
            input: stdin,
            output: stdout,
        }),
        commandRegistry: getCommands(),
        pokeAPI: new PokeAPI(),
        nextLocationURL: null,
        previousLocationURL: null,
        pokedex: {},
    };
}
export function getCommands() {
    return {
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays your Pokedex",
            callback: commandPokedex,
        },
        inspect: {
            name: "inscpect",
            description: "See details about a Pokemon in your Pokedex",
            callback: commandInspect,
        },
        map: {
            name: "map",
            description: "Displays the names of the next 20 location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of previous 20 location areas",
            callback: commandMapBack,
        },
        catch: {
            name: "catch",
            description: "Try and catch a pokemon given its name and add them to your Pokedex",
            callback: commandCatch,
        },
        explore: {
            name: "explore",
            description: "List all of the Pokemon in a given area",
            callback: commandExplore,
        },
        exit: {
            name: "exit",
            description: "Exit the pokedex",
            callback: commandExit,
        },
    };
}
