import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';
import { createChart } from '../components/chart_helper.js';

export function render(container) {
    const user = auth.getUser();

    container.innerHTML = `
        <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <h1 class="text-2xl font-header font-bold text-gray-900">Órdenes de Trabajo</h1>
                 <p class="text-gray-500 text-sm">Planificación y control de ejecución de mantenimiento.</p>
            </div>
            <div class="flex gap-3">
                 <button class="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-gray-50 flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    Exportar PDF
                </button>
                <button onclick="document.getElementById('new-ot-modal').classList.remove('hidden')" class="bg-brand-dark text-white px-4 py-2 rounded-lg font-medium shadow hover:bg-gray-800 transition flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Nueva OT
                </button>
            </div>
        </div>

        <!-- Metrics & Filters -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- Status Summary -->
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                 <div class="h-24 w-24 relative flex-shrink-0">
                    <canvas id="otStatusChart"></canvas>
                 </div>
                 <div>
                    <p class="text-xs text-gray-500 font-bold uppercase">Estado Semanal</p>
                    <div class="mt-2 space-y-1">
                        <div class="flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-blue-500"></span> 8 Prog.</div>
                        <div class="flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-green-500"></span> 5 Fin.</div>
                        <div class="flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-yellow-400"></span> 3 Ejec.</div>
                    </div>
                 </div>
            </div>

             <!-- Filters -->
            <div class="md:col-span-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                 <p class="text-xs text-gray-500 font-bold uppercase mb-3 text-sm">Filtrar Listado</p>
                 <div class="flex flex-wrap gap-4">
                     <select class="form-select text-sm border-gray-200 rounded-lg bg-gray-50 focus:border-brand-red focus:ring-brand-red w-40">
                        <option>Estado: Todos</option>
                        <option>Programada</option>
                        <option>En Ejecución</option>
                        <option>Finalizada</option>
                    </select>
                    <select class="form-select text-sm border-gray-200 rounded-lg bg-gray-50 focus:border-brand-red focus:ring-brand-red w-40">
                        <option>Tipo: Todos</option>
                        <option>Preventivo</option>
                        <option>Correctivo</option>
                    </select>
                    <div class="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                         <span class="text-xs text-gray-500 font-medium">Fecha:</span>
                         <span class="text-sm font-bold text-gray-700" id="ot-date-label">Mes Actual</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- OT List -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h3 class="font-bold text-gray-900">Listado de Órdenes</h3>
            </div>
            <div class="overflow-x-auto">
                <table class="min-w-full text-sm text-left">
                    <thead class="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th class="px-6 py-3">ID OT</th>
                            <th class="px-6 py-3">Descripción</th>
                            <th class="px-6 py-3">Activo</th>
                            <th class="px-6 py-3">Fecha Prog.</th>
                            <th class="px-6 py-3">Estado</th>
                            <th class="px-6 py-3">Responsable</th>
                            <th class="px-6 py-3 text-center">Acción</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${renderOTRow('OT-5021', 'Cambio de Revestimiento', 'Molino SAG', '28/12/2025', 'En Ejecución', 'Pedro Diaz', 'blue')}
                        ${renderOTRow('OT-5022', 'Inspección Mensual', 'Bomba 01', '29/12/2025', 'Programada', 'Juan Perez', 'gray')}
                        ${renderOTRow('OT-5019', 'Alineación Correa', 'Correa 102', '27/12/2025', 'Finalizada', 'Maria Silva', 'green')}
                        ${renderOTRow('OT-5023', 'Engrase General', 'Chancador', '30/12/2025', 'Programada', 'Técnico Ext.', 'gray')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- NEW OT MODAL -->
        <div id="new-ot-modal" class="fixed inset-0 bg-gray-900 bg-opacity-50 hidden z-50 flex items-center justify-center">
            <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden animate-fade-in-up">
                <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 class="font-header font-bold text-gray-800">Crear Orden de Trabajo</h3>
                    <button onclick="document.getElementById('new-ot-modal').classList.add('hidden')" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                        <input type="text" class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red" placeholder="Ej: Mantenimiento Preventivo 500h">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Activo</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Molino SAG</option>
                            <option>Bomba 01</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Tipo Mantenimiento</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Preventivo</option>
                            <option>Correctivo</option>
                            <option>Predictivo</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Programada</label>
                        <input type="date" class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                    </div>
                     <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Asignar a</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Juan Pérez</option>
                            <option>Maria Silva</option>
                            <option>Pedro Diaz</option>
                        </select>
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Instrucciones / Notas</label>
                        <textarea class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red" rows="2"></textarea>
                    </div>
                </div>
                <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                    <button onclick="document.getElementById('new-ot-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancelar</button>
                    <button onclick="document.getElementById('new-ot-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-white bg-brand-dark hover:bg-gray-900 rounded-lg shadow-sm">Generar Orden</button>
                </div>
            </div>
        </div>
    `;

    // Initialize logic
    const currentRange = globalState.getDateRange();
    const labelEl = document.getElementById('ot-date-label');
    if (labelEl) labelEl.innerText = currentRange.label;

    globalState.subscribe(range => {
        const el = document.getElementById('ot-date-label');
        if (el) el.innerText = range.label;
    });

    initOTCharts();
}

function initOTCharts() {
    createChart('otStatusChart', 'doughnut', ['Prog.', 'Ejec.', 'Fin.'], [
        {
            data: [8, 3, 5],
            backgroundColor: ['#9CA3AF', '#F59E0B', '#10B981'] // Gray (Prog), Yellow (Exec), Green (Fin)
        }
    ], {
        plugins: { legend: { display: false } }
    });
}

function renderOTRow(id, desc, asset, date, status, tech, colorKey) {
    const bgColors = {
        'blue': 'bg-blue-100 text-blue-800',
        'green': 'bg-green-100 text-green-800',
        'yellow': 'bg-yellow-100 text-yellow-800',
        'gray': 'bg-gray-100 text-gray-800'
    };
    const badgeClass = bgColors[colorKey] || bgColors['gray'];

    return `
        <tr class="hover:bg-gray-50 transition-colors group">
            <td class="px-6 py-4 font-bold text-gray-700">${id}</td>
            <td class="px-6 py-4 font-medium text-gray-900">${desc}</td>
            <td class="px-6 py-4 text-gray-600 text-xs uppercase tracking-wide">${asset}</td>
            <td class="px-6 py-4 text-gray-600">${date}</td>
            <td class="px-6 py-4"><span class="px-2 py-1 rounded-full text-xs font-bold ${badgeClass}">${status}</span></td>
            <td class="px-6 py-4 text-gray-600 text-sm">${tech}</td>
            <td class="px-6 py-4 text-center">
                <button class="text-gray-400 hover:text-brand-red transition-colors"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
            </td>
        </tr>
    `;
}
