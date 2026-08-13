/**
 * createElement - Creates an HTML element with the given properties.
 * @param {Object} props
 * @param {String} props.type - The tag name of the element to create.
 * @param {Object} [props.attribs={}] - Attributes to set, as {name: value} pairs.
 * @param {String} [props.textContent] - Safe text content (escaped automatically).
 * @param {String} [props.innerHTML] - Raw HTML content. Use only with trusted input.
 * @param {Array<Node>} [props.children=[]] - Child nodes/elements to append.
 * @param {Object} [props.events={}] - Event listeners, as {eventName: handler} pairs.
 * @returns {HTMLElement} The created element.
 */
export function createElement({
    type,
    attribs = {},
    textContent,
    innerHTML,
    children = [],
    events = {}
}) {
    if (!type || typeof type !== 'string')
        throw new TypeError('createElement: "type" must be a non-empty string');

    const element = document.createElement(type);

    for (const [name, value] of Object.entries(attribs))
        element.setAttribute(name, value);

    for (const [eventName, handler] of Object.entries(events))
        element.addEventListener(eventName, handler);

    if (innerHTML !== undefined)
        element.innerHTML = innerHTML; // caller's responsibility to sanitize
    else if (textContent !== undefined)
        element.textContent = textContent;

    for (const child of children)
        element.append(child);

    return element;
}