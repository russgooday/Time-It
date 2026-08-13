/**
 *
 * @param {string} url - The URL to fetch.
 * @param {('json' | 'text' | 'blob')} type - The type of response to return.
 * @returns {Promise} The response from the fetch.
 */
export async function fetchData(url, type='json') {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        return await response[type]();
    } catch (error) {
        console.error(error.message);
    }
}