import { isObjectEmpty } from "./collections";
import { flattenDAG } from "./dag";
import { sum } from "./math";

/**
 * @param lo Lower bound (inclusive)
 * @param hi Upper bound (exclusive)
 * @param bates Bates distribution value
 * @return integer in the range [lo, hi)
 */
 export function randInt(lo: number, hi: number, bates: number = 1): number {
    return Math.floor(randFloat(Math.round(lo), Math.round(hi), bates));
};

export function randFloat(lo: number, hi: number, bates: number = 1): number {
    let total: number = 0;
    const b = Math.floor(bates);
    if (b < 1) {
        throw new Error(`Invalid non-positive Bates distribution value: ${b}`);
    }
    for (let i = 0; i < b; i++) {
        total += Math.random() * (hi - lo) + lo;
    }
    return total / b;
}

/**
 * @param choices Array of objects to choose from
 * @returns A random element from the input array
 */
export function randChoice<T>(...choices: T[]): T {
    return choices[randInt(0, choices.length)];
};

/**
 * Given a mapping from keys to their respective weight, return a random key using the probability
 * of its weight relative to the total weight of all choices.
 * @param choices Mapping from key to weight
 * @returns Random key, considering each key's weight
 */
export function randWeightedChoice<T extends string>(choices: Record<T, number>): T {
    if (isObjectEmpty(choices)) {
        throw new Error('Cannot pick random weighted choice from empty object');
    }
    const total = sum(Object.values(choices));
    const roll = randInt(0, total);
    // Add weight of each choice until it exceeds the roll
    let cumulative = 0;
    for (const [key, weight] of Object.entries<number>(choices)) {
        cumulative += weight;
        if (roll < cumulative) {
            return key as T;
        }
    }
    throw new Error('Unable to pick a random weighted choice after iterating');
}

/**
 * Shuffles an array in-place.
 * @param input Input array
 * @returns Shuffled array
 */
export function shuffle<T>(input: T[]): T[] {
    for (let i = input.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [input[i], input[j]] = [input[j], input[i]];
    }
    return input;
}

/**
 * @returns True with probability p
 */
export function chance(p: number): boolean {
    return Math.random() < p;
}

/**
 * Given some input number, rounds to the nearest integer using the remainder as the probability.
 * For example, rounding `9.9` by chance is 90% likely to round up to `10` rather than down to `9`.
 * @param input Some input number that may contain a fraction
 * @returns The input number rounded to the nearest integer by chance
 */
export function roundByChance(input: number): number {
    const whole = Math.floor(Math.abs(input));
    const remainder = Math.abs(input) % 1;
    const polarity = input < 0 ? -1 : 1;
    return (whole * polarity) + (polarity * (chance(remainder) ? 1 : 0));
}

export function shuffleWithDependencies(input: string[], dependencies: Record<string, string[]>): string[] {
    const edges: Record<string, string[]> = {};
    const initializeEdge = (node: string) => {
        if (!edges[node]) {
            edges[node] = [];
        }
        existingNodes.add(node);
    };
    const addEdge = (from: string, to: string) => {
        initializeEdge(from);
        initializeEdge(to);
        edges[from]?.push(to);
    };
    const existingNodes: Set<string> = new Set();
    for (const [ key, values ] of Object.entries(dependencies)) {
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
            } else {
                addEdge(element, randomNode);
            }
        }
    }
    // console.log(JSON.stringify(edges, null, 2));
    const result = flattenDAG(edges, { randomize: true });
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

/**
 * Given a list of strings, assign each input a target such that the graph of targets form one large cycle.
 * @param input List of strings to be shuffled
 * @param options.whitelists For a given input string, a list of strings they'd prefer to have as their target
 * @param options.blacklists For a given input string, a list of strings they'd prefer to not have as their target
 * @param options.deterministic If true, ensure the result for a given set of inputs and options is always the same
 */
export function shuffleCycle(input: string[], options?: { whitelists?: Record<string, string[]>, blacklists?: Record<string, string[]>, deterministic?: boolean }): string[] {
    // First, validate the input list
    if (input.length === 0) {
        return [];
    }
    if (input.length !== new Set(input).size) {
        throw new Error('There cannot be duplicates in the input string list');
    }
    // First, compute the desirability of each input string
    const whitelists = options?.whitelists ?? {};
    const blacklists = options?.blacklists ?? {};
    const desirabilities: Record<string, number> = {};
    for (const x of input) {
        // Desirability is computed as the number of times this input shows up in any of the whitelists
        desirabilities[x] = Object.values(whitelists).filter(w => w.includes(x)).length;
    }
    // console.log(JSON.stringify(desirabilities, null, 2));
    // Sort the options by ascending desirability so options can be selected from the front
    const rawAllOptions = [...input];
    if (!options?.deterministic) {
        shuffle(rawAllOptions);
    }
    const allOptions = rawAllOptions.sort((x, y) => desirabilities[x] - desirabilities[y]);
    // console.log('sorted options: ' + JSON.stringify(allOptions));
    // Prime the result list with the first node
    const result: string[] = [allOptions[0]];
    while (result.length < allOptions.length) {
        const node = result[result.length - 1];
        const whitelist = whitelists[node] ?? [];
        const blacklist = blacklists[node] ?? [];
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

/**
 * For a list of keys and a list of values, randomly assign some number of values to each key in a way that guarantees each value a similar number of assignments.
 * @param keys List of keys
 * @param values List of values
 * @param options.valuesPerKey How many values should be assigned to each key
 * @param options.deterministic If true, the results of this function will be the same every time (no randomness)
 * @returns A mapping from each key to its list of assigned values
 */
export function getRandomlyDistributedAssignments(keys: string[], values: string[], options?: { valuesPerKey?: number, deterministic?: boolean }): Record<string, string[]> {
    const VALUES_PER_KEY = options?.valuesPerKey ?? 1;
    const DETERMINISTIC = options?.deterministic ?? false;

    // Prime the usage of each value to zero
    const valueUsage: Record<string, number> = {};
    for (const value of values) {
        valueUsage[value] = 0;
    }

    // For each key, assign the least used values
    const result: Record<string, string[]> = {};
    for (const key of keys) {
        const sortedOptions = (DETERMINISTIC ? values.sort() : shuffle(values)).sort((x, y) => valueUsage[x] - valueUsage[y]);
        const chosenOptions = sortedOptions.slice(0, VALUES_PER_KEY).sort();
        // Increment the usage of each chosen value
        for (const value of chosenOptions) {
            valueUsage[value] = (valueUsage[value] ?? 0) + 1;
        }
        // Assign the chosen values to this key
        result[key] = chosenOptions;
    }

    return result;
}