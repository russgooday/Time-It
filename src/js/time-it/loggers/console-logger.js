/**
 * @typedef {object} Result
 * @property {number} id - The id of the test.
 * @property {string} description - The description of the test.
 * @property {number} time - The time in milliseconds.
 * @property {number} iterations - The number of iterations.
 */
export default class Logger {
    /**
     * Function to run before time tests.
     * @param {string} title - Title for time tests.
     * @param {array} tests - Each test to perform {id, description, function}.
     * @param {number} iterations - The number of iterations.
     */
    before (title, tests, iterations) {
        console.log('Title:', title);
        console.log('Iterations:', iterations);
        console.table(tests, ['id', 'description', 'skipped']);
        void(tests);
    }
    /**
     * Function to run after each time tests.
     * @param {Result} result - The result of a test.
     */
    each (result) {
        const { id, description, time, opsPerSecond } = result;

        console.log(`${id}: ${description} - ${opsPerSecond} OpsPerSecond`);
        return result;
    }
    /**
     * Function to be called after all time tests.
     * @param {Result[]} results - Array of results for time tests.
     */
    end (results) {
        console.table(
            results,
            ['rank', 'description', 'opsPerSecond', 'compared_to_slowest']
        );
    }
};