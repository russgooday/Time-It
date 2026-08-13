import { fetchData } from '../utils/fetch.js';
import { pluck } from '/imports/collections/collections.js';
import Chart from 'chart.js/auto';
import CreateConfig from './config/chart-config.js';
import { createDescription, createTestsTable, createComparisonTable, createComparisonChart}
from '../templates/sections.js';

export default class Logger {

    constructor(rootElement) {
        this.rootElement = document.querySelector(rootElement) || document.documentElement;
        this.descriptionSource = {};
        this.elems = {};
    }

    // Events

    async before(title, tests, iterations) {
        const { path, text } = this.descriptionSource;

        if (typeof text === 'string') {
            this.renderDescription(text);
        } else if (typeof path === 'string') {
            const description = await fetchData(path, 'text');

            this.renderDescription(
                (typeof description === 'string')
                    ? description
                    : `Failed to import text file ${path}`
            );
        }

        this.renderTestsTable(tests, iterations);
    }

    each(result) {
        this.updateTestsTable(result.id, result.iterations, result.opsPerSecond);
    }

    end(results) {
        this.renderComparisonTable(results);
        this.renderComparisonChart(results);
    }

    appendElement(name, element) {
        const { elems, rootElement } = this;

        elems[name] = rootElement.insertAdjacentElement('beforeend', element)
        return elems[name];
    }

    // Description

    addDescription(descriptionSource /* { text, or path } */) {
        this.descriptionSource = { ...descriptionSource };

        return this;
    }

    renderDescription(description) {
        this.appendElement('description', createDescription(description));
    }

    // Tests Table

    updateTestsTable(testId, iterations, opsPerSecond) {
        const { testsTable } = this.elems;

        if (testsTable instanceof HTMLElement) {
            const row = testsTable.querySelector(`#test-${testId}`);
            const iterCell = row.querySelector(`.iterations`);
            const opsCell = row.querySelector(`.ops-per-second`);

            iterCell.textContent = iterations.toLocaleString();
            opsCell.textContent = opsPerSecond.toLocaleString();
        }
    }

    renderTestsTable(tests, iterations) {
        this.appendElement('testsTable', createTestsTable(tests, iterations));
    }

    // Final Comparisons

    renderComparisonTable(results) {
        this.appendElement('comparisonTable', createComparisonTable(results));
    }

    renderComparisonChart(results) {
        const chartSection = this.appendElement('comparisonChart', createComparisonChart());
        const ops = results.map(result => result.opsPerSecond);
        const labels = results.map(result => result.description);

        // setup config for chart
        const chartConfig = new CreateConfig('bar', {
            labels,
            datasets: [{
                label: 'Ops per second',
                data: ops,
                backgroundColor: 'rgb(40 190 190)'
            }]
        });

        chartConfig.setStepSize('y', ops);

        // render chart
        new Chart(chartSection.querySelector('#chart'), chartConfig);
    }
}
