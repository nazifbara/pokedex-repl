import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #cache;
    constructor() {
        const oneHour = 60 * 60 * 1000;
        this.#cache = new Cache(oneHour);
    }
    async fetchPokemon(name) {
        const url = `${PokeAPI.baseURL}/pokemon/${name}`;
        const cachedEntry = this.#cache.get(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }
        const response = await fetch(url, { method: "GET" });
        const data = await response.json();
        this.#cache.add(url, data);
        return data;
    }
    async fetchLocations(pageURL) {
        const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;
        const cachedEntry = this.#cache.get(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }
        const response = await fetch(url, {
            method: "GET",
        });
        const data = await response.json();
        this.#cache.add(url, data);
        return data;
    }
    async fetchLocation(area) {
        const url = `${PokeAPI.baseURL}/location-area/${area}`;
        const cachedEntry = this.#cache.get(url);
        if (cachedEntry?.val) {
            return cachedEntry.val;
        }
        const response = await fetch(url, {
            method: "GET",
        });
        const data = await response.json();
        this.#cache.add(url, data);
        return data;
    }
}
