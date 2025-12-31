import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';
import { createChart } from '../components/chart_helper.js';

export function render(container) {
    const user = auth.getUser();

    // Header
    const welcomeMsg = `Bienvenido de nuevo, ${user.name.split(' ')[0]}`;

    container.innerHTML = `
        <div class="mb-8 flex items-center justify-between">
            <div>
                <h1 class="text-2xl font-header font-bold text-gray-900">${welcomeMsg}</h1>
                <p class="text-gray-500 text-sm">Resumen de indicadores clave y alertas.</p>
            </div>
            <!-- Mock Date range moved to Global Header -->
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            ${renderKpiCard('Disponibilidad', '92.4%', '+1.2%', true, 'M13 10V3L4 14h7v7l9-11h-7z')}
            ${renderKpiCard('MTBF', '14 Días', '+2 Días', true, 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z')}
            ${renderKpiCard('MTTR', '4.2 Hrs', '-0.5 Hrs', true, 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', 'text-yellow-600')}
            ${renderKpiCard('Costo Mantención', '$12.5k', '-$2k', true, 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', 'text-green-600')}
        </div>

        <!-- Charts Row -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <!-- Main Chart -->
            <div class="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 class="font-header font-bold text-gray-900 mb-4">Tendencia de Disponibilidad</h3>
                <div class="h-64 relative">
                    <canvas id="mainTrendChart"></canvas>
                </div>
            </div>

            <!-- Secondary Chart -->
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 class="font-header font-bold text-gray-900 mb-4">Eventos por Tipo</h3>
                <div class="h-64 relative">
                    <canvas id="eventDistChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Recent Events Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 class="font-header font-bold text-gray-900">Eventos Recientes (Últimos 5)</h3>
                <button class="text-xs text-brand-red font-bold hover:underline" onclick="window.location.hash='#bitacora'">Ver Bitácora Completa →</button>
            </div>
            <div class="overflow-x-auto">
                <table class="min-w-full text-sm text-left">
                    <thead class="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th class="px-6 py-3">Activo</th>
                            <th class="px-6 py-3">Tipo</th>
                            <th class="px-6 py-3">Fecha/Hora</th>
                            <th class="px-6 py-3">Duración</th>
                            <th class="px-6 py-3 text-right">Costo Est.</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${renderRecentEventsRow('Molino SAG', 'Correctivo', 'Hoy, 08:30', '1.5h', '$2,500', 'bg-red-100 text-red-800')}
                        ${renderRecentEventsRow('Correa 102', 'Preventivo', 'Hoy, 10:15', '2.0h', '$450', 'bg-blue-100 text-blue-800')}
                        ${renderRecentEventsRow('Bomba 04', 'Predictivo', 'Ayer, 14:00', '0.5h', '$120', 'bg-green-100 text-green-800')}
                        ${renderRecentEventsRow('Chancador 1', 'Correctivo', 'Ayer, 09:12', '4.2h', '$12,000', 'bg-red-100 text-red-800')}
                        ${renderRecentEventsRow('Espesador 2', 'Preventivo', '26 Dic, 11:30', '3.0h', '$800', 'bg-blue-100 text-blue-800')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    initDashboardCharts();
}

function renderKpiCard(title, value, trend, isPositive, iconPath, iconColorClass = 'text-brand-red') {
    return `
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-xs text-gray-400 font-bold uppercase tracking-wider">${title}</p>
                    <h3 class="text-2xl font-bold text-gray-900 mt-1">${value}</h3>
                </div>
                <div class="p-2 bg-gray-50 rounded-lg ${iconColorClass}">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}"></path></svg>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="${isPositive ? 'text-green-600' : 'text-red-600'} font-bold flex items-center">
                    ${trend}
                </span>
                <span class="text-gray-400 ml-2">vs mes anterior</span>
            </div>
        </div>
    `;
}

function renderRecentEventsRow(asset, type, date, duration, cost, badgeClass) {
    return `
        <tr class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 font-medium text-gray-900">${asset}</td>
            <td class="px-6 py-4">
                <span class="px-2 py-1 rounded-full text-xs font-bold ${badgeClass}">${type}</span>
            </td>
            <td class="px-6 py-4 text-gray-600">${date}</td>
            <td class="px-6 py-4 text-gray-600">${duration}</td>
            <td class="px-6 py-4 text-right font-medium text-gray-900">${cost}</td>
        </tr>
    `;
}

function initDashboardCharts() {
    createChart('mainTrendChart', 'line', ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'], [
        {
            label: 'Disponibilidad %',
            data: [90, 92, 91, 94, 93, 89, 92],
            borderColor: '#D9232D',
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(217, 35, 45, 0.05)'
        }
    ], {
        scales: {
            y: { min: 80, max: 100 }
        }
    });

    createChart('eventDistChart', 'doughnut', ['Preventivo', 'Correctivo', 'Predictivo'], [
        {
            data: [65, 25, 10],
            backgroundColor: ['#1F2937', '#D9232D', '#9CA3AF'] // Brand colors
        }
    ]);
}
