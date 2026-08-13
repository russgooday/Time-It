import { wraps } from '/imports/collections/collections.js';
import { toOpsPerSecond, rankTimes } from './time-it/utils/utils.js';
import { benchmark } from './time-it/benchmark.js';

class TimeTest {
    constructor(id, description, fn) {
        this.id = id;
        this.description = description;
        this.fn = this.bench(fn);
    }

    /**
     * bench - Executes looped times tests on a function.
     * @param {Function} fn - The function to time.
     * @returns {Function} A wrapped function that returns the overall time for a test.
     */
    bench(fn) {
        // Updates the wrapper function with the passed functions name and toString method.
        const wrapper = wraps(fn);

        return wrapper (
            /**
             * wrapper
             * @param {object} options - Options to pass to the benchmark function.
             * @returns {object} Results of the benchmark test.
             */
            async function(options) {
                return await benchmark(fn, options);
            }
        );
    }

    async run(options) {
        return {
            id: this.id,
            description: this.description,
            ...await this.fn(options)
        };
    }
}

class TimeTests {
    #id = 1;

    constructor(title, logger) {
        this.title = title;
        this.logger = logger;
        this.tests = [];
    }

    add(description, fn) {
        this.tests.push(new TimeTest(this.#id++, description, fn));

        return this;
    }

    skip(description, fn) {
        const test = new TimeTest(this.#id++, description, fn);
        test.skipped = true;
        this.tests.push(test);

        return this;
    }

    async run (options = {}) {
        const results = [];
        const { title, tests, logger } = this;

        await logger.before(title, tests);

        for (const test of tests) {
            if (test.skipped) continue;

            const result = await test.run(options);
            logger.each(result);
            results.push(result);
        }

        logger.end(rankTimes(results));
    }
}


/**
 * Creates a new instance of TimeTests with the given title and logger.
 * @param {object} title - The title for the time tests.
 * @param {object} logger - The logger for the time tests.
 * @returns {TimeTests} A new instance of TimeTests.
 */
export default function timeTests(title, logger) {
    return new TimeTests(title, logger);
}