import { createChart } from '../components/chart_helper.js';

export function render(container) {
    container.innerHTML = `
        <div class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 class="text-2xl font-header font-bold text-gray-900">Ecosistema de Soluciones</h1>
                <p class="text-gray-500">Gestión integral del ciclo de vida de activos.</p>
            </div>
            <div class="flex gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm overflow-x-auto max-w-full">
                <button class="px-4 py-2 text-sm font-medium rounded-md bg-brand-red text-white shadow-sm whitespace-nowrap" id="tab-btn-indicators">Control Indicadores</button>
                <button class="px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap" id="tab-btn-reliability">Confiabilidad</button>
                <button class="px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap" id="tab-btn-financial">Financiero</button>
                <button class="px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap" id="tab-btn-governance">Gobernanza</button>
            </div>
        </div>

        <div id="ecosystem-content">
            <!-- Content Injected Here -->
        </div>
    `;

    // Tab Logic
    const tabs = {
        'indicators': renderIndicators,
        'reliability': renderReliability,
        'financial': renderFinancial,
        'governance': renderGovernance
    };

    const contentDiv = document.getElementById('ecosystem-content');
    const buttons = container.querySelectorAll('button[id^="tab-btn-"]');

    function switchTab(tabName) {
        // Update Buttons
        buttons.forEach(btn => {
            if (btn.id === `tab-btn-${tabName}`) {
                btn.className = 'px-4 py-2 text-sm font-medium rounded-md bg-brand-red text-white shadow-sm transition-all whitespace-nowrap';
            } else {
                btn.className = 'px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all whitespace-nowrap';
            }
        });

        // Render Content
        contentDiv.innerHTML = tabs[tabName]();

        // Init specifics
        if (tabName === 'indicators') initIndicatorCharts();
        if (tabName === 'reliability') initReliabilityCharts();
        if (tabName === 'financial') initFinancialCharts();
        if (tabName === 'governance') initGovernanceCharts();
    }

    // Attach Listeners
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.id.replace('tab-btn-', '');
            switchTab(tab);
        });
    });

    // Default Tab
    switchTab('indicators');
}

function renderIndicators() {
    return `
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">MTTR (Tiempo Medio Reparación)</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">4.2 Hrs</h3>
                <span class="text-red-500 text-xs font-medium">↑ 10% vs Meta (3.8h)</span>
            </div>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">MTBF (Tiempo Medio Falla)</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">320 Hrs</h3>
                 <span class="text-green-600 text-xs font-medium">↑ 5% vs Meta</span>
            </div>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">Disponibilidad Física</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">91.5%</h3>
                 <span class="text-yellow-600 text-xs font-medium">▬ En Meta</span>
            </div>
             <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">Backlog Técnico</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">45 OT</h3>
                 <span class="text-red-500 text-xs font-medium">12 Vencidas</span>
            </div>
        </div>

        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
            <h3 class="font-header font-semibold text-gray-900 mb-6">Evolución Comparativa: MTTR vs MTBF</h3>
            <div class="h-80 relative">
                <canvas id="indicatorsChart"></canvas>
            </div>
        </div>
    `;
}

function renderReliability() {
    return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
             <!-- Left Col: Analysis Tools -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Jack Knife Analysis -->
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                             <h3 class="font-header font-semibold text-gray-900">Análisis Jack Knife (Dispersión)</h3>
                             <p class="text-xs text-gray-500 mt-1">Seleccione hasta 6 activos para análisis comparativo.</p>
                        </div>
                        <div class="relative group">
                            <button class="flex items-center gap-2 text-xs border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 text-gray-600">
                                <span>Filtrar Activos</span>
                                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                        </div>
                    </div>
                    
                    <div class="h-80 relative">
                        <canvas id="jackKnifeChart"></canvas>
                    </div>
                </div>

                 <!-- Weibull Placeholder -->
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 class="font-header font-semibold text-gray-900 mb-2">Curvas de Weibull</h3>
                    <p class="text-sm text-gray-500 mb-6">Probabilidad de falla acumulada para equipo crítico: <span class="font-medium text-gray-800">Molino SAG 01</span>.</p>
                     <div class="h-64 bg-gray-50 rounded border border-gray-100 flex items-center justify-center text-gray-400 italic">
                        [Gráfico de Distribución Weibull]
                    </div>
                </div>
            </div>

            <!-- Right Col: Criticality Matrix -->
            <div class="space-y-6">
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 class="font-header font-semibold text-gray-900 mb-4">Matriz de Criticidad</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                            <div>
                                <p class="text-sm font-bold text-gray-900">Críticos (A)</p>
                                <p class="text-xs text-gray-500">Requieren monitoreo continuo</p>
                            </div>
                            <span class="text-2xl font-bold text-brand-red">8</span>
                        </div>
                         <div class="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                            <div>
                                <p class="text-sm font-bold text-gray-900">Importantes (B)</p>
                                <p class="text-xs text-gray-500">Mantenimiento preventivo</p>
                            </div>
                            <span class="text-2xl font-bold text-yellow-600">42</span>
                        </div>
                         <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                            <div>
                                <p class="text-sm font-bold text-gray-900">Baja Criticidad (C)</p>
                                <p class="text-xs text-gray-500">Running to failure</p>
                            </div>
                            <span class="text-2xl font-bold text-green-600">156</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderFinancial() {
    return `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 max-w-4xl">
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">Costo Total Fallas (YTD)</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">$145,200 USD</h3>
                <span class="text-red-500 text-xs font-medium">↑ 8% sobre presupuesto</span>
            </div>
             <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-gray-400 uppercase">OPEX Mantenimiento</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-2">$42,000 USD/mes</h3>
                 <span class="text-green-600 text-xs font-medium">↓ 2% Eficiencia lograda</span>
            </div>
        </div>

        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex justify-between items-center mb-6">
                 <h3 class="font-header font-semibold text-gray-900">Impacto Financiero por Sistema</h3>
            </div>
            <div class="h-80 relative">
                <canvas id="financialChart"></canvas>
            </div>
        </div>
    `;
}

function renderGovernance() {
    return `
        <div class="grid grid-cols-1 gap-6 mb-8">
            <!-- Header Status -->
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                     <h3 class="font-header font-semibold text-gray-900">Gobernanza y Continuidad Operacional</h3>
                     <p class="text-sm text-gray-500">Nivel de madurez del sistema e independencia técnica.</p>
                </div>
                <div class="flex items-center gap-4">
                    <div class="text-right">
                        <p class="text-xs font-bold text-brand-red uppercase">IM Partner Index</p>
                        <p class="text-xl font-bold text-gray-900">Nivel 3: Proactivo</p>
                    </div>
                    <div class="bg-red-50 p-2 rounded-full text-brand-red">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <!-- Roles Coverage -->
                 <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 class="font-header font-semibold text-gray-900 mb-4">Cobertura de Roles</h3>
                    <ul class="space-y-4">
                        <li class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Planificación</span>
                            <span class="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-full">100%</span>
                        </li>
                        <li class="flex justify-between items-center">
                            <span class="text-sm text-gray-600">Confiabilidad</span>
                            <span class="px-2 py-1 text-xs font-bold bg-yellow-100 text-yellow-700 rounded-full">Parcial</span>
                        </li>
                    </ul>
                 </div>

                 <!-- Procedures Status -->
                 <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 md:col-span-2">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="font-header font-semibold text-gray-900">Adherencia a Procedimientos</h3>
                        <span class="text-xs text-gray-500">Auditado: 15 Dic</span>
                    </div>
                    <table class="w-full text-left text-sm">
                        <thead class="text-gray-500 font-medium border-b border-gray-100">
                            <tr>
                                <th class="pb-2">Procedimiento</th>
                                <th class="pb-2">Cumplimiento</th>
                                <th class="pb-2">Estado</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            <tr>
                                <td class="py-2 font-medium">Gestión Backlog</td>
                                <td class="py-2 text-green-600 font-bold">95%</td>
                                <td class="py-2"><span class="w-2 h-2 rounded-full bg-green-500 inline-block"></span></td>
                            </tr>
                            <tr>
                                <td class="py-2 font-medium">Análisis Causa Raíz</td>
                                <td class="py-2 text-brand-red font-bold">40%</td>
                                <td class="py-2"><span class="w-2 h-2 rounded-full bg-red-500 inline-block"></span></td>
                            </tr>
                        </tbody>
                    </table>
                 </div>
            </div>

            <!-- Radar Chart -->
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 class="font-header font-semibold text-gray-900 mb-4">Radar de Madurez (IM Partner Index)</h3>
                <div class="h-80 relative">
                    <canvas id="governanceChart"></canvas>
                </div>
            </div>
        </div>
    `;
}

function initFinancialCharts() {
    createChart('financialChart', 'bar', ['Chancado', 'Molienda', 'Flotación', 'Espesadores', 'Relaves'], [
        {
            label: 'Costo Correctivo (USD)',
            data: [12000, 45000, 8000, 5000, 2000],
            backgroundColor: [
                'rgba(217, 35, 45, 0.4)',
                'rgba(217, 35, 45, 1)',
                'rgba(217, 35, 45, 0.3)',
                'rgba(217, 35, 45, 0.2)',
                'rgba(217, 35, 45, 0.1)'
            ],
            // force stacking if needed separately or single stack
        },
        {
            label: 'Costo Preventivo (USD)',
            data: [15000, 25000, 15000, 10000, 5000],
            backgroundColor: '#4B5563'
        }
    ], {
        scales: {
            x: { stacked: true },
            y: { stacked: true, title: { display: true, text: 'Miles de USD' } }
        }
    });
}

function initGovernanceCharts() {
    createChart('governanceChart', 'radar', ['Estrategia', 'Organización', 'Planificación', 'Ejecución', 'Confiabilidad', 'Costos'], [
        {
            label: 'Nivel Actual',
            data: [4, 3, 4, 3, 2, 4],
            backgroundColor: 'rgba(217, 35, 45, 0.2)',
            borderColor: '#D9232D',
            pointBackgroundColor: '#D9232D',
        },
        {
            label: 'Meta Anual',
            data: [5, 4, 5, 4, 4, 4],
            backgroundColor: 'transparent',
            borderColor: '#9CA3AF',
            borderDash: [5, 5],
            pointBackgroundColor: 'transparent',
            pointRadius: 0
        }
    ], {
        scales: {
            r: {
                angleLines: { color: '#F3F4F6' },
                grid: { color: '#F3F4F6' },
                suggestedMin: 0,
                suggestedMax: 5,
                ticks: { backdropColor: 'transparent', stepSize: 1 }
            }
        }
    });
}

function initIndicatorCharts() {
    createChart('indicatorsChart', 'bar', ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'], [
        {
            label: 'MTTR (Hrs) - Escala Izq',
            data: [4.5, 3.8, 5.2, 4.2],
            backgroundColor: '#D9232D',
            yAxisID: 'y',
            order: 2
        },
        {
            label: 'MTBF (Hrs) - Escala Der',
            data: [300, 320, 280, 350],
            borderColor: '#1F2937',
            type: 'line',
            yAxisID: 'y1',
            order: 1
        }
    ], {
        scales: {
            y: { position: 'left', title: { display: true, text: 'Horas' } },
            y1: { position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'Horas' } }
        }
    });
}

function initReliabilityCharts() {
    const ctx = document.getElementById('jackKnifeChart').getContext('2d');
    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Equipos Críticos',
                data: [
                    { x: 12, y: 450, r: 10, label: 'Molino SAG' },
                    { x: 2, y: 120, r: 5, label: 'Correa 001' },
                    { x: 8, y: 80, r: 6, label: 'Bomba 2' },
                    { x: 15, y: 60, r: 8, label: 'Chancador' }
                ],
                backgroundColor: 'rgba(217, 35, 45, 0.6)',
                borderColor: '#D9232D'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.raw.label + ` (Frec: ${context.raw.x}, Downtime: ${context.raw.y})`;
                        }
                    }
                },
                legend: { display: false }
            },
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    title: { display: true, text: 'Frecuencia de Fallas (N°)', font: { family: "'Inter', sans-serif" } }
                },
                y: {
                    title: { display: true, text: 'Tiempo Fuera de Servicio (Hrs)', font: { family: "'Inter', sans-serif" } }
                }
            }
        }
    });
}
