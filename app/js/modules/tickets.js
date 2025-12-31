import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';
import { createChart } from '../components/chart_helper.js';

export function render(container) {
    const user = auth.getUser();

    container.innerHTML = `
        <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <h1 class="text-2xl font-header font-bold text-gray-900">Tickets Operativos</h1>
                 <p class="text-gray-500 text-sm">Gestión de alertas y levantamientos en terreno.</p>
            </div>
            <button onclick="document.getElementById('new-ticket-modal').classList.remove('hidden')" class="bg-brand-red text-white px-4 py-2 rounded-lg font-medium shadow hover:bg-red-700 transition flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                Nuevo Ticket
            </button>
        </div>

        <!-- Metric Summary -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- Status Chart -->
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                 <div class="h-24 w-24 relative flex-shrink-0">
                    <canvas id="ticketStatusChart"></canvas>
                 </div>
                 <div>
                    <p class="text-xs text-gray-500 font-bold uppercase">Resumen de Estados</p>
                    <div class="mt-2 space-y-1">
                        <div class="flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-red-500"></span> 5 Críticos</div>
                        <div class="flex items-center gap-2 text-xs"><span class="w-2 h-2 rounded-full bg-yellow-500"></span> 12 Pendientes</div>
                    </div>
                 </div>
            </div>
             <!-- Filters Box -->
            <div class="md:col-span-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
                <p class="text-xs text-gray-500 font-bold uppercase mb-3">Filtros Rápidos</p>
                <div class="flex gap-4">
                    <select class="form-select block w-full text-sm border-gray-200 rounded-lg bg-gray-50 focus:border-brand-red focus:ring-brand-red">
                        <option>Estado: Todos</option>
                        <option>Pendiente</option>
                        <option>En Proceso</option>
                        <option>Cerrado</option>
                    </select>
                    <select class="form-select block w-full text-sm border-gray-200 rounded-lg bg-gray-50 focus:border-brand-red focus:ring-brand-red">
                        <option>Prioridad: Todas</option>
                        <option>Alta</option>
                        <option>Media</option>
                        <option>Baja</option>
                    </select>
                    <button class="text-brand-red text-sm font-bold whitespace-nowrap hover:underline">Limpiar</button>
                </div>
            </div>
        </div>

        <!-- Ticket Board/List -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <!-- Mock List Content -->
             <div class="divide-y divide-gray-100">
                ${renderTicketRow('TKT-2023-001', 'Fuga en Bomba 02', 'Alta', 'Pendiente', 'Juan Pérez', 'Hoy 10:00')}
                ${renderTicketRow('TKT-2023-002', 'Ruido en Chancador', 'Media', 'En Revisión', 'Maria Silva', 'Hoy 09:30')}
                ${renderTicketRow('TKT-2023-003', 'Falta Iluminación', 'Baja', 'Cerrado', 'Pedro D.', 'Ayer 15:45')}
                ${renderTicketRow('TKT-2023-004', 'Vibración Motor Cinta', 'Alta', 'Pendiente', 'Juan Pérez', 'Ayer 14:00')}
             </div>
        </div>

        <!-- NEW TICKET MODAL -->
        <div id="new-ticket-modal" class="fixed inset-0 bg-gray-900 bg-opacity-50 hidden z-50 flex items-center justify-center">
            <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-fade-in-up">
                <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 class="font-header font-bold text-gray-800">Nuevo Ticket Operativo</h3>
                    <button onclick="document.getElementById('new-ticket-modal').classList.add('hidden')" class="text-gray-400 hover:text-gray-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div class="p-6 space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Activo</label>
                        <select class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red">
                            <option>Seleccionar Activo...</option>
                            <option>Molino SAG</option>
                            <option>Chancador Primario</option>
                            <option>Bomba 01</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Prioridad</label>
                        <div class="flex gap-4">
                            <label class="flex items-center"><input type="radio" name="priority" class="text-brand-red focus:ring-brand-red" checked> <span class="ml-2 text-sm text-gray-600">Baja</span></label>
                            <label class="flex items-center"><input type="radio" name="priority" class="text-yellow-500 focus:ring-yellow-500"> <span class="ml-2 text-sm text-gray-600">Media</span></label>
                            <label class="flex items-center"><input type="radio" name="priority" class="text-red-600 focus:ring-red-600"> <span class="ml-2 text-sm text-gray-600">Alta</span></label>
                        </div>
                    </div>
                     <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Descripción del Problema</label>
                        <textarea class="w-full border-gray-300 rounded-lg text-sm focus:ring-brand-red focus:border-brand-red" rows="3" placeholder="Describa la anomalía..."></textarea>
                    </div>
                     <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Evidencia (Opcional)</label>
                        <input type="file" class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-brand-dark hover:file:bg-gray-200"/>
                    </div>
                </div>
                <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
                    <button onclick="document.getElementById('new-ticket-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">Cancelar</button>
                    <button onclick="document.getElementById('new-ticket-modal').classList.add('hidden')" class="px-4 py-2 text-sm font-medium text-white bg-brand-red hover:bg-red-700 rounded-lg shadow-sm">Crear Ticket</button>
                </div>
            </div>
        </div>
    `;

    // Init Chart
    createChart('ticketStatusChart', 'doughnut', ['Crítico', 'Pendiente', 'Cerrado'], [
        {
            data: [5, 12, 20],
            backgroundColor: ['#EF4444', '#F59E0B', '#10B981']
        }
    ], {
        plugins: { legend: { display: false } }
    });
}

function renderTicketRow(id, title, priority, status, user, time) {
    const priorityColors = {
        'Alta': 'bg-red-100 text-red-800',
        'Media': 'bg-yellow-100 text-yellow-800',
        'Baja': 'bg-blue-100 text-blue-800'
    };

    return `
        <div class="p-4 hover:bg-gray-50 transition flex items-center justify-between group cursor-pointer">
            <div class="flex items-center gap-4">
                 <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                    ${id.split('-')[1]}
                 </div>
                 <div>
                    <h4 class="font-bold text-gray-900 text-sm group-hover:text-brand-red transition-colors">${title}</h4>
                    <p class="text-xs text-gray-500">${id} • ${user} • ${time}</p>
                 </div>
            </div>
            <div class="flex items-center gap-3">
                 <span class="px-2 py-1 rounded text-xs font-bold ${priorityColors[priority] || 'bg-gray-100'}">${priority}</span>
                 <span class="text-sm text-gray-600 font-medium">${status}</span>
                 <button class="text-gray-300 hover:text-gray-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button>
            </div>
        </div>
    `;
}
