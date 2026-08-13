// Tests: reduce performance tests with Objects
import timeTests from '/src/js/time-it.js';
import Logger from '/src/js/time-it/loggers/logger.js';

// Sample data to wrangle with
import foodItems from './setup/food-items.js';

// Functions to benchmark against vanilla JS Reduce
import { reduceObject } from '/imports/collections/collections.js';
import reduce from 'lodash/reduce';

// ----- SETUP -----

// Vanilla JS reduce using Object.entries
const vanillaReduce = function(items) {
    return Object.entries(items).reduce((result, [item, key]) => {
        if (item in result)
            result[item].push(key);
        else
            result[item] = [key];
        return result;
    }, {});
};

// Custom JS reduce
const customReduce = function(items) {
    return reduceObject(items, (result, item, key) => {
        if (item in result)
            result[item].push(key);
        else
            result[item] = [key];
        return result;
    }, {});
};

// loDash Reduce
const lodashReduce = function(items) {
    return reduce(items, (result, item, key) => {
        if (item in result)
            result[item].push(key);
        else
            result[item] = [key];
        return result;
    }, {});
};

// ----- END SETUP -----


// Construct the tests
const title = 'Reduce performance tests: Categorise a list of objects containing food items';
const logger = new Logger('#tests');

// markdown description to be converted to HTML and added as a section
logger.addDescription({ path:'/tests/descriptions/reduce-object-tests.md' })

const reduceMapTest = (
    timeTests(title, logger)
        .add(
            'Vanilla JS reduce',
            () => {
                return foodItems.map(vanillaReduce);
            }
        )
        .add(
            '_.loDash reduce',
            () => {
                return foodItems.map(lodashReduce);
            }
        )
        .add(
            'Custom reduce',
            () => {
                return foodItems.map(customReduce);
            }
        )
);

reduceMapTest.run(1000); // 1000 iterations