import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';
import { createChart } from '../components/chart_helper.js';

export function render(container) {
    const user = auth.getUser();

    container.innerHTML = `
        <div class="mb-6">
            <h1 class="text-2xl font-header font-bold text-gray-900">Indicadores Analíticos</h1>
            <p class="text-gray-500 text-sm">Análisis de fallas, tendencias de confiabilidad y backlog técnico.</p>
        </div>

        <!-- Filter Context Display -->
        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
                 <span class="text-sm font-medium text-gray-600">Contexto de Datos:</span>
                 <span class="px-3 py-1 bg-brand-red/10 border border-brand-red/20 rounded-full text-xs font-bold text-brand-red" id="analytics-date-label">Mes Actual</span>
            </div>
            <div class="flex gap-2">
                <button class="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200">Exportar Excel</button>
                <button class="px-4 py-2 text-sm font-medium text-white bg-brand-red hover:bg-red-700 rounded-lg shadow-sm">Generar Reporte PDF</button>
            </div>
        </div>

        <!-- Top Section: Backlog Overview (Counters) -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 p-5">
                <p class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Backlog Total</p>
                <div class="flex items-end gap-2">
                    <span class="text-3xl font-bold text-gray-900">124</span>
                    <span class="text-xs text-red-500 font-medium mb-1">↑ 12%</span>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 p-5">
                <p class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Pendiente</p>
                <div class="flex items-end gap-2">
                    <span class="text-3xl font-bold text-yellow-600">45</span>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 p-5">
                 <p class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">En Ejecución</p>
                 <div class="flex items-end gap-2">
                    <span class="text-3xl font-bold text-blue-600">32</span>
                </div>
            </div>
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 p-5">
                 <p class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Terminado (No Cerrado)</p>
                 <div class="flex items-end gap-2">
                    <span class="text-3xl font-bold text-green-600">47</span>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <!-- 1. Pareto Chart (Primary) -->
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h3 class="font-header font-bold text-gray-900 mb-1">Pareto de Fallas</h3>
                        <p class="text-xs text-gray-400">Frecuencia por Modo de Falla (80/20).</p>
                    </div>
                </div>
                <div class="h-80 relative w-full">
                    <canvas id="paretoChart"></canvas>
                </div>
            </div>

            <!-- 2. MTTR / MTBF Trend -->
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <div class="flex justify-between items-start mb-6">
                    <div>
                        <h3 class="font-header font-bold text-gray-900 mb-1">Tendencia Confiabilidad</h3>
                        <p class="text-xs text-gray-400">Evolución de MTTR (Horas) y MTBF (Días).</p>
                    </div>
                </div>
                <div class="h-80 relative w-full">
                    <canvas id="reliabilityTrendChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Detailed Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div class="px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h3 class="font-header font-bold text-gray-900">Detalle de Eventos Críticos</h3>
            </div>
            <div class="overflow-x-auto">
                <table class="min-w-full text-sm text-left">
                     <thead class="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th class="px-6 py-3">Activo</th>
                            <th class="px-6 py-3">Modo de Falla</th>
                            <th class="px-6 py-3 text-center">Frecuencia</th>
                            <th class="px-6 py-3 text-center">MTTR (h)</th>
                            <th class="px-6 py-3 text-right">Costo Est. ($)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <tr class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4 font-medium text-gray-900">Molino SAG 01</td>
                            <td class="px-6 py-4 text-gray-600">Desgaste Revestimiento</td>
                            <td class="px-6 py-4 text-center">12</td>
                            <td class="px-6 py-4 text-center">8.5</td>
                            <td class="px-6 py-4 text-right font-medium">$45,200</td>
                        </tr>
                        <tr class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4 font-medium text-gray-900">Bomba Alimentación 03</td>
                            <td class="px-6 py-4 text-gray-600">Falla Sello Mecánico</td>
                            <td class="px-6 py-4 text-center">8</td>
                            <td class="px-6 py-4 text-center">4.2</td>
                            <td class="px-6 py-4 text-right font-medium">$12,800</td>
                        </tr>
                         <tr class="hover:bg-gray-50 transition-colors">
                            <td class="px-6 py-4 font-medium text-gray-900">Correa Transportadora 102</td>
                            <td class="px-6 py-4 text-gray-600">Desalineamiento</td>
                            <td class="px-6 py-4 text-center">5</td>
                            <td class="px-6 py-4 text-center">2.1</td>
                            <td class="px-6 py-4 text-right font-medium">$5,400</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Initialize logic
    const currentRange = globalState.getDateRange();
    const labelEl = document.getElementById('analytics-date-label');
    if (labelEl) labelEl.innerText = currentRange.label;

    initAnalyticsCharts();

    globalState.subscribe(range => {
        const el = document.getElementById('analytics-date-label');
        if (el) el.innerText = range.label;
        // Here we would reload charts with real data
    });
}

function initAnalyticsCharts() {
    // 1. Pareto Chart (Bar + Line)
    // Mixed chart type
    createChart('paretoChart', 'bar', ['Desgaste', 'Eléctrico', 'Operacional', 'Lubricación', 'Otros'], [
        {
            type: 'bar',
            label: 'Frecuencia',
            data: [42, 23, 15, 8, 12],
            backgroundColor: '#D9232D',
            order: 2,
            yAxisID: 'y'
        },
        {
            type: 'line',
            label: '% Acumulado',
            data: [42, 65, 80, 88, 100],
            borderColor: '#1F2937',
            borderWidth: 2,
            borderDash: [5, 5],
            tension: 0.1,
            pointRadius: 3,
            order: 1,
            yAxisID: 'y1'
        }
    ], {
        scales: {
            y: {
                beginAtZero: true,
                title: { display: true, text: 'Frecuencia (Eventos)' }
            },
            y1: {
                position: 'right',
                min: 0,
                max: 100,
                grid: { drawOnChartArea: false },
                title: { display: true, text: '% Acumulado' }
            }
        },
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    });

    // 2. MTTR / MTBF Trend (Line Chart)
    createChart('reliabilityTrendChart', 'line', ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'], [
        {
            label: 'MTBF (Días)',
            data: [12, 14, 11, 15],
            borderColor: '#10B981', // Green
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.3,
            yAxisID: 'y'
        },
        {
            label: 'MTTR (Horas)',
            data: [120, 110, 135, 95], // Scaled for demonstration compatibility, typically MTTR is hours vs Days for MTBF
            borderColor: '#D9232D', // Red
            backgroundColor: 'rgba(217, 35, 45, 0.1)',
            tension: 0.3,
            yAxisID: 'y1'
        }
    ], {
        scales: {
            y: {
                beginAtZero: true,
                position: 'left',
                title: { display: true, text: 'MTBF (Días)' }
            },
            y1: {
                beginAtZero: true,
                position: 'right',
                grid: { drawOnChartArea: false },
                title: { display: true, text: 'MTTR (Minutos/Horas)' }
            }
        },
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    });
}
