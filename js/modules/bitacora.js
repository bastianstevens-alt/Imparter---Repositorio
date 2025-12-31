import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';

export function render(container) {
    const user = auth.getUser();

    // Role Visibility Logic
    const showCosts = user.role !== 'tecnico';

    container.innerHTML = `
        <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <h1 class="text-2xl font-header font-bold text-gray-900">Bitácora Técnica</h1>
                 <p class="text-gray-500 text-sm">Registro histórico de eventos e intervenciones.</p>
            </div>
            <div class="flex gap-3">
                 <button class="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-gray-50 flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    Exportar
                </button>
                <button onclick="document.getElementById('new-log-modal').classList.remove('hidden')" class="bg-brand-red text-white px-4 py-2 rounded-lg font-medium shadow hover:bg-red-700 transition flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    Ingreso Rápido
                </button>
            </div>
        </div>

        <!-- Filters -->
        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap gap-4 items-center">
            <div class="flex items-center gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                <span class="font-bold">Filtrar por:</span>
            </div>
            <select class="form-select text-sm border-gray-200 rounded-lg bg-gray-50 py-1.5 w-32 focus:ring-brand-red">
                <option>Activo</option>
                <option>Molino</option>
                <option>Bomba</option>
            </select>
            <select class="form-select text-sm border-gray-200 rounded-lg bg-gray-50 py-1.5 w-32 focus:ring-brand-red">
                <option>Técnico</option>
                <option>Juan P.</option>
                <option>Maria S.</option>
            </select>
            <select class="form-select text-sm border-gray-200 rounded-lg bg-gray-50 py-1.5 w-32 focus:ring-brand-red">
                <option>C. Costo</option>
                <option>Op. Planta</option>
            </select>
             <div class="flex items-center gap-2 ml-auto">
                 <span class="text-xs text-brand-red font-bold uppercase" id="bitacora-date-label">Mes Actual</span>
            </div>
        </div>

        <!-- Log List -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="min-w-full text-sm text-left">
                    <thead class="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                        <tr>
                            <th class="px-6 py-3">Fecha</th>
                            <th class="px-6 py-3">Activo</th>
                            <th class="px-6 py-3">Evento</th>
                            <th class="px-6 py-3">Descripción / Acción</th>
                            <th class="px-6 py-3">Técnico</th>
                            <th class="px-6 py-3 text-center">Detuvo Prod?</th>
                            ${showCosts ? '<th class="px-6 py-3 text-right">Costo Total</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${renderLogRow('28/12/23 10:30', 'Molino SAG', 'Correctivo', 'Falla en lubricación de descanso. Se rellenó nivel.', 'Juan Perez', true, '$1,200', showCosts)}
                        ${renderLogRow('28/12/23 08:15', 'Bomba 04', 'Preventivo', 'Cambio de sellos programado.', 'Maria Silva', false, '$450', showCosts)}
                        ${renderLogRow('27/12/23 14:00', 'Correa 102', 'Inspección', 'Ruido detectado en polín de retorno.', 'Pedro Diaz', false, '$0', showCosts)}
                        ${renderLogRow('27/12/23 09:30', 'Chancador', 'Correctivo', 'Atollo de material. Despeje manual.', 'Equipo Turno A', true, '$5,000', showCosts)}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- NEW LOG MODAL -->
        <div id="new-log-modal" class="fixed inset-0 bg-gray-900 bg-opacity-50 hidden z-50 flex items-center justify-center">
            <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden animate-fade-in-up">
                <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 class="font-header font-bold text-gray-800">Nueva Entrada Bitácora</h3>
                    <button onclick="document.getElementById('new-log-modal').classList.add('hidden')" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Activo</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Seleccionar...</option>
                            <option>Molino SAG</option>
                            <option>Bomba 01</option>
                        </select>
                    </div>
                     <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Tipo Evento</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Correctivo</option>
                            <option>Preventivo</option>
                            <option>Inspección</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Fecha/Hora Inicio</label>
                        <input type="datetime-local" class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Fecha/Hora Término</label>
                        <input type="datetime-local" class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Descripción de la Falla</label>
                        <textarea class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red" rows="2"></textarea>
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Acción Realizada</label>
                        <textarea class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red" rows="2"></textarea>
                    </div>
                     <div class="md:col-span-2 flex items-center gap-2 mt-2">
                        <input type="checkbox" id="stop-prod" class="text-brand-red focus:ring-brand-red rounded border-gray-300 w-4 h-4">
                        <label for="stop-prod" class="text-sm font-bold text-gray-700">¿Detuvo Producción?</label>
                    </div>

                    <!-- Cost Fields (Only if Admin) -->
                    ${showCosts ? `
                    <div class="md:col-span-2 border-t border-gray-100 pt-3 mt-1">
                        <h4 class="text-xs font-bold text-gray-500 uppercase mb-2">Costos Asociados (Opcional)</h4>
                        <div class="grid grid-cols-3 gap-3">
                            <div><label class="block text-xs text-gray-500">Repuestos ($)</label><input type="number" class="w-full border-gray-300 rounded text-sm h-8"></div>
                            <div><label class="block text-xs text-gray-500">Mano Obra ($)</label><input type="number" class="w-full border-gray-300 rounded text-sm h-8"></div>
                            <div><label class="block text-xs text-gray-500">Otros ($)</label><input type="number" class="w-full border-gray-300 rounded text-sm h-8"></div>
                        </div>
                    </div>
                    ` : ''}
                </div>
                <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                    <button onclick="document.getElementById('new-log-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancelar</button>
                    <button onclick="document.getElementById('new-log-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-white bg-brand-red hover:bg-red-700 rounded-lg shadow-sm">Guardar Registro</button>
                </div>
            </div>
        </div>
    `;

    // Initialize Logic
    globalState.subscribe(range => {
        const el = document.getElementById('bitacora-date-label');
        if (el) el.innerText = range.label;
    });
}

function renderLogRow(date, asset, type, desc, tech, stopped, cost, showCost) {
    const typeColors = {
        'Correctivo': 'text-red-700 bg-red-50',
        'Preventivo': 'text-blue-700 bg-blue-50',
        'Inspección': 'text-gray-700 bg-gray-100'
    };
    const badge = typeColors[type] || 'text-gray-700 bg-gray-100';

    return `
        <tr class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 text-gray-600 whitespace-nowrap">${date}</td>
            <td class="px-6 py-4 font-medium text-gray-900">${asset}</td>
            <td class="px-6 py-4"><span class="px-2 py-1 rounded text-xs font-bold ${badge}">${type}</span></td>
            <td class="px-6 py-4 text-gray-600 max-w-sm truncate text-xs" title="${desc}">${desc}</td>
            <td class="px-6 py-4 text-gray-600">${tech}</td>
            <td class="px-6 py-4 text-center">
                ${stopped ? '<span class="inline-block w-3 h-3 bg-red-500 rounded-full" title="Sí"></span>' : '<span class="inline-block w-3 h-3 bg-gray-200 rounded-full" title="No"></span>'}
            </td>
            ${showCost ? `<td class="px-6 py-4 text-right font-medium text-gray-900">${cost}</td>` : ''}
        </tr>
    `;
}
