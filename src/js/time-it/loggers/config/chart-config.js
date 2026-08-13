function calculateStepSize(data) {
    const maxValue = Math.max(...data);
    return 10 ** Math.floor(Math.log10(maxValue));
}

function getThemeColors() {
    const style = getComputedStyle(document.body);
    return {
        tickColor: style.getPropertyValue('--primary-color'),
        gridColor: style.getPropertyValue('--grid-color')
    };
}

function createAxis(colors, font) {
    return {
        grid: { color: colors.gridColor },
        ticks: { color: colors.tickColor, font }
    };
}

class ConfigOptions {
    constructor() {
        const colors = getThemeColors();

        this.responsive = true;
        this.maintainAspectRatio = false;
        this.animation = false;
        this.plugins = { legend: { display: false } };

        this.scales = {
            x: createAxis(colors, { size: 16, weight: 300, family: 'Poppins' }),
            y: createAxis(colors, { family: 'Roboto Mono' })
        };
        this.scales.y.beginAtZero = true;
    }

    setStepSize(axis, size) {
        this.scales[axis].ticks.stepSize = size;
        return this;
    }
}

export default class CreateConfig {
    constructor(type, data = {}) {
        this.type = type;
        this.data = data;
        this.options = new ConfigOptions();
    }

    setStepSize(axis, size) {
        this.options.setStepSize(
            axis,
            Array.isArray(size) ? calculateStepSize(size) : size
        );

        return this;
    }
}