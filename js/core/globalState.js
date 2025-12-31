
// Global State for Shared Filters (Date Range, etc.)
const state = {
    dateRange: {
        start: null,
        end: null,
        label: 'Mes Actual'
    },
    observers: []
};

// Initialize with Current Month
function init() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0); // End of current month
    setDateRange(start, end, 'Mes Actual');
}

function setDateRange(start, end, label) {
    state.dateRange.start = start;
    state.dateRange.end = end;
    state.dateRange.label = label;
    notifyObservers();
}

function getDateRange() {
    return { ...state.dateRange };
}

function subscribe(callback) {
    state.observers.push(callback);
}

function notifyObservers() {
    state.observers.forEach(cb => cb(state.dateRange));
}

// Helpers for Date presets
export const DatePresets = {
    currentMonth: () => {
        const now = new Date();
        return {
            start: new Date(now.getFullYear(), now.getMonth(), 1),
            end: new Date(now.getFullYear(), now.getMonth() + 1, 0),
            label: 'Mes Actual'
        };
    },
    last30Days: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);
        return { start, end, label: 'Últimos 30 días' };
    },
    last6Months: () => {
        const end = new Date();
        const start = new Date();
        start.setMonth(end.getMonth() - 6);
        return { start, end, label: 'Últimos 6 Meses' };
    }
};

init();

export const globalState = {
    setDateRange,
    getDateRange,
    subscribe,
    DatePresets
};
