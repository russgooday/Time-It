import foodItems from '../data/food-items.json' with {type: 'json'};
import { pickSome } from '/imports/collections/collections.js';

/* Build a collection of randomly picked food items */
export default Array.from(
    {length: 50},
    () => Object.fromEntries(pickSome(Object.entries(foodItems)))
);
