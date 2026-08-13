// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules
const enOrdinalRules = new Intl.PluralRules('en-GB', { type: 'ordinal' });
const suffixes = new Map([['one', 'st'],['two', 'nd'],['few', 'rd'],['other', 'th']]);

const toOrdinals = (n) => {
    const rule = enOrdinalRules.select(n);
    const suffix = suffixes.get(rule);
    return `${n}${suffix}`;
};

const percentageOf = (a, b) => (a / b) * 100;
const percentageIncrease = (a, b) => ((b - a) / a) * 100;
const percentageDecrease = (a, b) => ((a - b) / a) * 100;

const formatNum = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 }).format;

/**
 * @param {object[]} results - An array of test results.
 * @returns {object[]} - A new array indexed by rank and with compared to slowest properties.
 * @example
 * const times = [{ value: 10 }, { value: 5 }, { value: 15 }];
 * [
 *    { value: 5, rank: '1st', compared_to_slowest: '200% faster' },
 *    { value: 10, rank: '2nd', compared_to_slowest: '50% faster' },
 *    { value: 15, rank: '3rd', compared_to_slowest: 'slowest' }
 * ]
 */
export function rankTimes(results) {
    if (results.length <= 1) return results;

    const orderedResults = results.toSorted((a, b) => b.opsPerSecond - a.opsPerSecond);
    const last = orderedResults.at(-1);
    const rankedResults = [];

    for (const [i, result] of orderedResults.entries()) {
        const rank = toOrdinals(i + 1);
        const compared = (result.opsPerSecond > last.opsPerSecond)
            ? `${formatNum(percentageIncrease(last.opsPerSecond, result.opsPerSecond))}% faster`
            : 'slowest';

        rankedResults.push({ ...result, rank, compared_to_slowest: compared })
    }

    return rankedResults;
}

/**
 * Calculates the number of operations per second based on the given time and iterations.
 * @param {number} time - The total time taken for the operations, in milliseconds.
 * @param {number} iterations - The number of iterations or operations performed.
 * @param {number} precision - The number of decimal places (defaults to 3)
 * @returns {number} The number of operations per second, formatted to three decimal places.
 */
export function toOpsPerSecond(time, iterations, precision=3) {
    return Number((1 / (time / iterations / 1000)).toFixed(precision));
}