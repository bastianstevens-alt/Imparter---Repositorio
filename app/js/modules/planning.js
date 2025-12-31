import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';

export function render(container) {
    const user = auth.getUser();

    container.innerHTML = `
        <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <h1 class="text-2xl font-header font-bold text-gray-900">Planificación</h1>
                 <p class="text-gray-500 text-sm">Carta Gantt y capacidad de recursos.</p>
            </div>
            <div class="flex gap-3">
                 <button class="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-gray-50">
                    Cargar Plan (.Project)
                </button>
                <div class="bg-gray-100 p-1 rounded-lg flex text-sm font-medium">
                    <button class="px-3 py-1 bg-white shadow rounded text-gray-800">Semana</button>
                    <button class="px-3 py-1 text-gray-500 hover:text-gray-900">Mes</button>
                    <button class="px-3 py-1 text-gray-500 hover:text-gray-900">Semestre</button>
                </div>
            </div>
        </div>

        <!-- Metrics -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs text-gray-400 font-bold uppercase">Cumplimiento Prog.</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-1">87%</h3>
                <div class="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                    <div class="bg-brand-red h-1.5 rounded-full" style="width: 87%"></div>
                </div>
            </div>
             <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs text-gray-400 font-bold uppercase">Capacidad HH</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-1">92%</h3>
                 <p class="text-xs text-gray-500 mt-1">Saturación Alta</p>
            </div>
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs text-gray-400 font-bold uppercase">Adherencia Prog.</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-1">95%</h3>
                <p class="text-xs text-green-600 mt-1">En meta</p>
            </div>
             <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs text-gray-400 font-bold uppercase">Backlog Estático</p>
                <h3 class="text-2xl font-bold text-gray-900 mt-1">12 Sem</h3>
                 <p class="text-xs text-red-500 mt-1">Crítico</p>
            </div>
        </div>

        <!-- Gantt Chart Container -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            <div class="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                 <h3 class="font-bold text-gray-900 flex items-center gap-2">
                    <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    Semana 52 (25 Dic - 31 Dic)
                 </h3>
                 <div class="flex gap-2">
                    <span class="flex items-center gap-1 text-xs text-gray-500"><span class="w-3 h-3 bg-blue-500 rounded-sm"></span> Prev.</span>
                    <span class="flex items-center gap-1 text-xs text-gray-500"><span class="w-3 h-3 bg-red-500 rounded-sm"></span> Corr.</span>
                    <span class="flex items-center gap-1 text-xs text-gray-500"><span class="w-3 h-3 bg-purple-500 rounded-sm"></span> Proy.</span>
                 </div>
            </div>
            
            <div class="overflow-x-auto">
                <div class="min-w-[800px] p-6">
                    <!-- Gantt Body -->
                    <div class="grid grid-cols-8 gap-0 border-b border-gray-200 mb-2 pb-2 text-center text-xs font-bold text-gray-500 uppercase">
                        <div class="col-span-1 text-left pl-2">Activo</div>
                        <div>Lun 25</div>
                        <div>Mar 26</div>
                        <div>Mie 27</div>
                        <div>Jue 28</div>
                        <div>Vie 29</div>
                        <div>Sab 30</div>
                        <div>Dom 31</div>
                    </div>

                    <!-- Row 1 -->
                    ${renderGanttRow('Molino SAG', [
        { start: 2, span: 2, type: 'prev', label: 'Cambio Revestimiento' }
    ])}
                    
                    <!-- Row 2 -->
                    ${renderGanttRow('Bomba 04', [
        { start: 1, span: 1, type: 'corr', label: 'Falla Sello' },
        { start: 5, span: 2, type: 'prev', label: 'Insp. General' }
    ])}

                    <!-- Row 3 -->
                     ${renderGanttRow('Correa 102', [
        { start: 3, span: 3, type: 'proy', label: 'Modernización Sensor' }
    ])}

                    <!-- Row 4 -->
                     ${renderGanttRow('Espesador 2', [
        { start: 6, span: 2, type: 'prev', label: 'Limpieza' }
    ])}
                </div>
            </div>
        </div>
    `;
}

function renderGanttRow(asset, events) {
    // Grid has 8 columns: 1 for name, 7 for days
    // Events need to be mapped to columns 2-8
    let eventHTML = '';

    events.forEach(ev => {
        const colStart = ev.start + 1; // Shift because col 1 is Asset Name
        const colorClass = ev.type === 'prev' ? 'bg-blue-100 border-l-4 border-blue-500 text-blue-700' :
            (ev.type === 'corr' ? 'bg-red-100 border-l-4 border-red-500 text-red-700' : 'bg-purple-100 border-l-4 border-purple-500 text-purple-700');

        eventHTML += `
            <div class="col-start-${colStart} col-span-${ev.span} mx-1 p-1 rounded text-[10px] font-bold truncate leading-tight flex items-center shadow-sm hover:opacity-80 cursor-pointer ${colorClass}" title="${ev.label}">
                ${ev.label}
            </div>
        `;
    });

    return `
        <div class="grid grid-cols-8 gap-0 border-b border-gray-100 py-3 text-sm items-center hover:bg-gray-50">
            <div class="col-span-1 font-medium text-gray-900 pl-2 truncate" title="${asset}">${asset}</div>
            ${eventHTML}
        </div>
    `;
}
