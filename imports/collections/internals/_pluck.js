/**
 * Pluck - A function that plucks specified key values from an array of objects
 * @function
 * @param {object[]} collection The collection of objects to pluck values from.
 * @param {string} key The key to pluck values from.
 * @returns {any[]} An array of values plucked from the collection.
 * @example
 * const people = [{name: 'Fred', age: 42}, {name: 'Barney', age: 40}]
 * pluck(people, 'name') // ['Fred', 'Barney']
 */
export function pluck(collection, key) {
    const length = collection.length;
    const plucked = Array(length);

    for (let i = 0; i < length; i++) {
        plucked[i] = collection[i][key];
    }

    return plucked;
}

/**
 * Pluck Multiple - A function that plucks multiple specified key values from an array of objects
 * @function
 * @param {object[]} collection The collection of objects to pluck values from.
 * @param {...string} keys The keys to pluck values from.
 * @returns {any[][]} An array of arrays, each containing values plucked for the corresponding key.
 * @example
 * const people = [{name: 'Fred', age: 42}, {name: 'Barney', age: 40}]
 * pluckMultiple(people, 'name', 'age') // [['Fred', 'Barney'], [42, 40]]
 */
export function pluckMultiple(collection, ...keys) {
    const numKeys = keys.length;

    if (numKeys === 0) return [];

    const length = collection.length;

    // Single-key fast path (returns flat array)
    if (numKeys === 1) {
        return pluck(collection, keys[0]);
    }

    // Multi-key path: Pre-allocate outer and inner arrays
    const plucked = new Array(numKeys);

    for (let j = 0; j < numKeys; j++) {
        plucked[j] = new Array(length);
    }

    // Single-pass data transposition
    for (let i = 0; i < length; i++) {
        const entry = collection[i];

        for (let j = 0; j < numKeys; j++) {
            plucked[j][i] = entry[keys[j]];
        }
    }

    return plucked;
}