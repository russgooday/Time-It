const opsPerSec = (iterations, time) => iterations / (time / 1000);

/**
 * warmup - Warms up a function by executing it repeatedly until the minimum
 * duration or minimum runs are achieved.
 * @param {Function} fn - The function to warm up.
 * @param {Object} [options={}] - Configuration options.
 * @param {number} [options.warmupTime=1000] - The minimum warmup duration in milliseconds.
 * @param {number} [options.minRuns=30] - The minimum number of runs to execute.
 * @returns {number} - The total number of runs executed.
 */
export function warmup(fn, { warmupTime = 1000, minRuns = 30 } = {}) {
    const start = performance.now();
    let runs = 0, duration = 0;

    while (duration < warmupTime || runs < minRuns) {
        fn();
        duration = performance.now() - start;
        runs++;
    }

    return runs;
}

/**
 * calculateBatchSize - Calculates the number of times a function can be called
 * in a given time interval (10ms by default).
 * @param {Function} fn - The function to be benchmarked.
 * @param {number} [runs=5] - The number of times to call the function for measurement.
 * @param {number} [intervalTime=25] - The time interval in milliseconds.
 * @returns {number} - The calculated batch size.
 */
export function calculateBatchSize(fn, runs = 10, intervalTime = 25) {
    const start = performance.now();
    for (let i = 0; i < runs; i++) fn();
    const end = performance.now();

    const perCallTime = (end - start) / runs;
    // calculates how many calls can be made within the intervalTime
    return Math.max(1, Math.floor(intervalTime / perCallTime));
}

/**
 * benchmark - Runs a benchmark on a function by repeatedly calling it in batches
 * until the total duration is reached.
 * @param {Function} fn - The function to be benchmarked.
 * @param {Object} [options={}] - Configuration options.
 * @param {number} [options.totalDuration=5000] - The total duration in milliseconds to run the benchmark.
 * @returns {Promise<Object>} - An object containing time (ms), iterations, and opsPerSec.
 */
export async function benchmark(fn, options = {}) {
    const {
        totalDuration = 10000,
        warmUpRuns = warmup(fn),
        batchSize = calculateBatchSize(fn),
        minRuns = 30
    } = options;

    const samples = [];

    let time = 0;
    let iterations = 0;
    let batchTime = 0;

    while (time < totalDuration || iterations < minRuns) {

        const batchStart = performance.now();
        for (let i = 0; i < batchSize; i++) fn();
        const batchEnd = performance.now();

        batchTime = (batchEnd - batchStart);
        time += batchTime;
        iterations += batchSize;

        samples.push(batchTime / batchSize);

        await new Promise(r => setTimeout(r, 0));
    }

    return {
        time,
        iterations,
        opsPerSecond: opsPerSec(iterations, time),
        samples,
        warmUpRuns
    };
}