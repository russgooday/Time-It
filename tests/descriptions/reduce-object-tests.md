# Performance Tests: Categorising Grocery Items Using Reduce Functions
---
### Overview
A performance test that evaluates different implementations of the reduce functionâ€”vanilla JavaScript, Lodash, and a custom versionâ€”by categorizing a collection of grocery items into groups based on their respective categories.

### Test Setup
The test operates on an array of objects with ramdomly picked food items and their respective categories.

```json
[
    {
        "tuna": "Meat and Fish",
        "eggs": "Dairy and Eggs",
        "cheese": "Dairy and Eggs",
        ...
    },
	{
        "apples": "Fruit",
        "eggs": "Dairy and Eggs",
        "wine": "Beverages",
        ...
    },
    ...
]
```
### Tests and Output
Using the same map function, each callback function reduces the food items to categorised groups.

A sample callback using vanilla JavaScript's reduce function.

```javascript
const vanillaReduce = function(items) {
    return Object.entries(items).reduce((result, [item, key]) => {
        if (item in result) {
            result[item].push(key);
        } else {
            result[item] = [key];
        }
        return result;
    }, {});
};

map(foodItems, vanillaReduce);
```
Example output grouped by categories.

```json
[
    {
        "Meat and Fish": ["tuna", ...],
        "Dairy and Eggs": ["eggs", "cheese", ...],
        "Beverages": ["coffee", "wine", ...]
        ...
    },
    ...
]
```