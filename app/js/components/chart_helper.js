export function createChart(canvasId, type, labels, datasets, options = {}) {
    const ctx = document.getElementById(canvasId).getContext('2d');

    // Default Colors based on Corporate Red schema
    const colors = {
        red: '#D9232D',
        redLight: '#FCA5A5',
        gray: '#4B5563',
        grayLight: '#E5E7EB'
    };

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    font: {
                        family: "'Inter', sans-serif",
                        size: 11
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(31, 41, 55, 0.9)',
                titleFont: { family: "'Montserrat', sans-serif" },
                bodyFont: { family: "'Inter', sans-serif" },
                padding: 12,
                cornerRadius: 4
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { family: "'Inter', sans-serif" } }
            },
            y: {
                grid: { borderDash: [2, 4], color: '#F3F4F6' },
                ticks: { font: { family: "'Inter', sans-serif" } },
                beginAtZero: true
            }
        },
        ...options
    };

    return new Chart(ctx, {
        type: type,
        data: {
            labels: labels,
            datasets: datasets
        },
        options: defaultOptions
    });
}
