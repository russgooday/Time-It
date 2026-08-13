import { marked } from 'marked';
import highlightJs from 'highlight.js';
import DOMPurify from 'dompurify';
import { createElement } from '../utils/dom.js';

/**
 * createSection - Creates a section element with the given id and innerHTML.
 * @param {String} id - The id to set on the section element.
 * @param {String} innerHTML - The inner HTML content of the section element.
 * @returns {HTMLElement} The created section element.
 */
const createSection = (id, innerHTML) => createElement({
    type: 'section', attribs: { 'id': id }, innerHTML
});


/**
 * createDescription - Creates a description section from the given markdown.
 * @param {String} markdown - The markdown content to be converted into HTML.
 * @returns {HTMLElement} The description section element.
 */
export const createDescription = (markdown) => {
    const cleanHTML = DOMPurify.sanitize(marked.parse(markdown));
    const section = createSection(
        'description', `<div class='container'>${cleanHTML}</div>`
    );

    // Highlight any code blocks within the description section
    section.querySelectorAll('code').forEach(el => highlightJs.highlightElement(el));

    return section;
};


/**
 * createTestsTable - Creates a table section for displaying test results.
 * @param {Iterable} tests - An iterable of test objects, each containing an id and description.
 * @returns {HTMLElement} The tests table section element.
 */
export const createTestsTable = (tests) => createSection(
    'tests-section',
    `<div class='container'>
        <table id='test-results'>
            <caption>Running tests...</caption>
            <tr>
                <th scope='colgroup'>Description</th>
                <th scope='colgroup'>Iterations</th>
                <th scope='colgroup'>Operations Per Second</th>
            </tr>
            ${Array.from(tests, (test) => (`
                <tr id='test-${test.id}'>
                    <td class='description'>${test.description}</td>
                    <td class='iterations'>${test.skipped ? "<span class='skipped'>skipped</span>": ''}</td>
                    <td class='ops-per-second'>${test.skipped ? "<span class='skipped'>skipped</span>": ''}</td>
                </tr>
            `)).join('')}
        </table>
    </div>`
);


/**
 * createComparisonTable - Creates a comparison table in order from fastest to slowest.
 * @param {Iterable} results - An iterable of result objects,
 * each containing rank, description, and compared_to_slowest properties.
 * @returns {HTMLElement} The comparison table section element.
 */
export const createComparisonTable = (results) => createSection(
    'compared-results-section',
    `<div class='container'>
        <table id='final-results'>
            <caption>Test results compared to slowest:</caption>
            <tr>
                <th scope='colgroup'>Rank</th>
                <th scope='colgroup'>Description</th>
                <th scope='colgroup'>Compared to Slowest</th>
            </tr>
            ${Array.from(results, (result) => (`
                <tr>
                    <td class='rank'>${result.rank}</td>
                    <td class='description'>${result.description}</td>
                    <td class='compared'>${result.compared_to_slowest}</td>
                </tr>
            `)).join('')}
        </table>
    </div>`
);


/**
 * createComparisonChart - Creates a wrapper section for the comparison chart.
 * @returns {HTMLElement} The comparison chart section element.
 */
export const createComparisonChart = () => createSection(
    'comparison-chart-section',
    `<div class='container'><canvas id='chart' height='200'></canvas></div>`
);
