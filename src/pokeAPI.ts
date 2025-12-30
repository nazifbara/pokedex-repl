import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache;

    constructor() {
        const oneHour = 60 * 60 * 1000;
        this.#cache = new Cache(oneHour);
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${name}`;

        const cachedEntry = this.#cache.get<Pokemon>(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }

        const response = await fetch(url, { method: "GET" });

        const data: Pokemon = await response.json();
        this.#cache.add(url, data);
        return data;
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;

        const cachedEntry = this.#cache.get<ShallowLocations>(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }

        const response = await fetch(url, {
            method: "GET",
        });

        const data: ShallowLocations = await response.json();
        this.#cache.add(url, data);
        return data;
    }

    async fetchLocation(area: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${area}`;

        const cachedEntry = this.#cache.get<Location>(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }

        const response = await fetch(url, {
            method: "GET",
        });

        const data: Location = await response.json();
        this.#cache.add(url, data);
        return data;
    }
}

export type Pokemon = {
    name: string;
    base_experience: number;
    height: number;
    weight: number;
};

export type ShallowLocations = {
    next: string | null;
    previous: string | null;
    results: { name: string; url: string }[];
};

export type Location = {
    name: string;
    pokemon_encounters: PokemonEncounters[];
};

type PokemonEncounters = {
    pokemon: {
        name: string;
    };
};
