export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(number) {
        this.#interval = number;
        this.#startReapLoop();
    }
    #reap() {
        for (const [key, value] of this.#cache.entries()) {
            if (value.createdAt < Date.now() - this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }
    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
    }
    add(key, val) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val,
        });
    }
    get(key) {
        return this.#cache.get(key);
    }
}
