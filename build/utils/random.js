"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomlyDistributedAssignments = exports.shuffleCycle = exports.shuffleWithDependencies = exports.roundByChance = exports.chance = exports.shuffle = exports.randWeightedChoice = exports.randChoice = exports.randFloat = exports.randInt = void 0;
const collections_1 = require("./collections");
const dag_1 = require("./dag");
const math_1 = require("./math");
/**
 * @param lo Lower bound (inclusive)
 * @param hi Upper bound (exclusive)
 * @param bates Bates distribution value
 * @return integer in the range [lo, hi)
 */
function randInt(lo, hi, bates = 1) {
    return Math.floor(randFloat(Math.round(lo), Math.round(hi), bates));
}
exports.randInt = randInt;
;
function randFloat(lo, hi, bates = 1) {
    let total = 0;
    const b = Math.floor(bates);
    if (b < 1) {
        throw new Error(`Invalid non-positive Bates distribution value: ${b}`);
    }
    for (let i = 0; i < b; i++) {
        total += Math.random() * (hi - lo) + lo;
    }
    return total / b;
}
exports.randFloat = randFloat;
/**
 * @param choices Array of objects to choose from
 * @returns A random element from the input array
 */
function randChoice(...choices) {
    return choices[randInt(0, choices.length)];
}
exports.randChoice = randChoice;
;
/**
 * Given a mapping from keys to their respective weight, return a random key using the probability
 * of its weight relative to the total weight of all choices.
 * @param choices Mapping from key to weight
 * @returns Random key, considering each key's weight
 */
function randWeightedChoice(choices) {
    if ((0, collections_1.isObjectEmpty)(choices)) {
        throw new Error('Cannot pick random weighted choice from empty object');
    }
    const total = (0, math_1.sum)(Object.values(choices));
    const roll = randInt(0, total);
    // Add weight of each choice until it exceeds the roll
    let cumulative = 0;
    for (const [key, weight] of Object.entries(choices)) {
        cumulative += weight;
        if (roll < cumulative) {
            return key;
        }
    }
    throw new Error('Unable to pick a random weighted choice after iterating');
}
exports.randWeightedChoice = randWeightedChoice;
/**
 * Shuffles an array in-place.
 * @param input Input array
 * @returns Shuffled array
 */
function shuffle(input) {
    for (let i = input.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [input[i], input[j]] = [input[j], input[i]];
    }
    return input;
}
exports.shuffle = shuffle;
/**
 * @returns True with probability p
 */
function chance(p) {
    return Math.random() < p;
}
exports.chance = chance;
/**
 * Given some input number, rounds to the nearest integer using the remainder as the probability.
 * For example, rounding `9.9` by chance is 90% likely to round up to `10` rather than down to `9`.
 * @param input Some input number that may contain a fraction
 * @returns The input number rounded to the nearest integer by chance
 */
function roundByChance(input) {
    const whole = Math.floor(Math.abs(input));
    const remainder = Math.abs(input) % 1;
    const polarity = input < 0 ? -1 : 1;
    return (whole * polarity) + (polarity * (chance(remainder) ? 1 : 0));
}
exports.roundByChance = roundByChance;
function shuffleWithDependencies(input, dependencies) {
    const edges = {};
    const initializeEdge = (node) => {
        if (!edges[node]) {
            edges[node] = [];
        }
        existingNodes.add(node);
    };
    const addEdge = (from, to) => {
        var _a;
        initializeEdge(from);
        initializeEdge(to);
        (_a = edges[from]) === null || _a === void 0 ? void 0 : _a.push(to);
    };
    const existingNodes = new Set();
    for (const [key, values] of Object.entries(dependencies)) {
        for (const value of values) {
            if (input.includes(key) && input.includes(value)) {
                addEdge(value, key);
            }
        }
    }
    // Add the remaining elements to the DAG
    for (const element of input) {
        // If there were no dependencies to prime the graph, prime it with this element
        if (existingNodes.size === 0) {
            initializeEdge(element);
        }
        // If the graph is already primed, add this element somewhere random
        else if (!existingNodes.has(element)) {
            const randomNode = randChoice(...Array.from(existingNodes));
            if (chance(0.5)) {
                addEdge(randomNode, element);
            }
            else {
                addEdge(element, randomNode);
            }
        }
    }
    // console.log(JSON.stringify(edges, null, 2));
    const result = (0, dag_1.flattenDAG)(edges, { randomize: true });
    return result;
    // return input.sort((x, y) => {
    //     if (dependencies[x] === y) {
    //         return 1;
    //     } else if (dependencies[y] === x) {
    //         return -1;
    //     }
    //     else return Math.random() - Math.random();
    // })
}
exports.shuffleWithDependencies = shuffleWithDependencies;
/**
 * Given a list of strings, assign each input a target such that the graph of targets form one large cycle.
 * @param input List of strings to be shuffled
 * @param options.whitelists For a given input string, a list of strings they'd prefer to have as their target
 * @param options.blacklists For a given input string, a list of strings they'd prefer to not have as their target
 * @param options.deterministic If true, ensure the result for a given set of inputs and options is always the same
 */
function shuffleCycle(input, options) {
    var _a, _b, _c, _d;
    // First, validate the input list
    if (input.length === 0) {
        return [];
    }
    if (input.length !== new Set(input).size) {
        throw new Error('There cannot be duplicates in the input string list');
    }
    // First, compute the desirability of each input string
    const whitelists = (_a = options === null || options === void 0 ? void 0 : options.whitelists) !== null && _a !== void 0 ? _a : {};
    const blacklists = (_b = options === null || options === void 0 ? void 0 : options.blacklists) !== null && _b !== void 0 ? _b : {};
    const desirabilities = {};
    for (const x of input) {
        // Desirability is computed as the number of times this input shows up in any of the whitelists
        desirabilities[x] = Object.values(whitelists).filter(w => w.includes(x)).length;
    }
    // console.log(JSON.stringify(desirabilities, null, 2));
    // Sort the options by ascending desirability so options can be selected from the front
    const rawAllOptions = [...input];
    if (!(options === null || options === void 0 ? void 0 : options.deterministic)) {
        shuffle(rawAllOptions);
    }
    const allOptions = rawAllOptions.sort((x, y) => desirabilities[x] - desirabilities[y]);
    // console.log('sorted options: ' + JSON.stringify(allOptions));
    // Prime the result list with the first node
    const result = [allOptions[0]];
    while (result.length < allOptions.length) {
        const node = result[result.length - 1];
        const whitelist = (_c = whitelists[node]) !== null && _c !== void 0 ? _c : [];
        const blacklist = (_d = blacklists[node]) !== null && _d !== void 0 ? _d : [];
        const remainingOptions = allOptions.filter(x => !result.includes(x));
        // First, check if an option from the whitelist can be selected
        const whitelistedOptions = remainingOptions.filter(x => whitelist.includes(x));
        // console.log(`${node} preferred options: ${whitelistedOptions}`);
        if (whitelistedOptions.length > 0) {
            const target = whitelistedOptions[0];
            result.push(target);
            continue;
        }
        // Else, try an option that isn't blacklisted
        const nonBlacklistedOptions = remainingOptions.filter(x => !blacklist.includes(x));
        // console.log(`${node} acceptable options: ${nonBlacklistedOptions}`);
        if (nonBlacklistedOptions.length > 0) {
            const target = nonBlacklistedOptions[0];
            result.push(target);
            continue;
        }
        // Else, just choose the first available option
        // console.log(`${node} last resort options: ${remainingOptions}`);
        const lastResort = remainingOptions[0];
        result.push(lastResort);
    }
    return result;
}
exports.shuffleCycle = shuffleCycle;
/**
 * For a list of keys and a list of values, randomly assign some number of values to each key in a way that guarantees each value a similar number of assignments.
 * @param keys List of keys
 * @param values List of values
 * @param options.valuesPerKey How many values should be assigned to each key
 * @param options.deterministic If true, the results of this function will be the same every time (no randomness)
 * @returns A mapping from each key to its list of assigned values
 */
function getRandomlyDistributedAssignments(keys, values, options) {
    var _a, _b, _c;
    const VALUES_PER_KEY = (_a = options === null || options === void 0 ? void 0 : options.valuesPerKey) !== null && _a !== void 0 ? _a : 1;
    const DETERMINISTIC = (_b = options === null || options === void 0 ? void 0 : options.deterministic) !== null && _b !== void 0 ? _b : false;
    // Prime the usage of each value to zero
    const valueUsage = {};
    for (const value of values) {
        valueUsage[value] = 0;
    }
    // For each key, assign the least used values
    const result = {};
    for (const key of keys) {
        const sortedOptions = (DETERMINISTIC ? values.sort() : shuffle(values)).sort((x, y) => valueUsage[x] - valueUsage[y]);
        const chosenOptions = sortedOptions.slice(0, VALUES_PER_KEY).sort();
        // Increment the usage of each chosen value
        for (const value of chosenOptions) {
            valueUsage[value] = ((_c = valueUsage[value]) !== null && _c !== void 0 ? _c : 0) + 1;
        }
        // Assign the chosen values to this key
        result[key] = chosenOptions;
    }
    return result;
}
exports.getRandomlyDistributedAssignments = getRandomlyDistributedAssignments;
//# sourceMappingURL=random.js.map