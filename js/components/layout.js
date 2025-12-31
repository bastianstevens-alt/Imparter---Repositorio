import { auth } from '../core/auth.js';
import { globalState } from '../core/globalState.js';

let isSidebarCollapsed = false;

// Expose updateDateFilter to window so the HTML onclick works
window.updateDateFilter = (type) => {
    let range;
    if (type === 'currentMonth') range = globalState.DatePresets.currentMonth();
    if (type === 'last30') range = globalState.DatePresets.last30Days();
    if (type === 'last6Months') range = globalState.DatePresets.last6Months();

    if (range) {
        globalState.setDateRange(range.start, range.end, range.label);
    }
};

window.toggleSidebar = () => {
    isSidebarCollapsed = !isSidebarCollapsed;
    renderLayout(); // Re-render to apply classes
};

export function renderLayout() {
    const sidebar = document.getElementById('sidebar-container');
    const header = document.getElementById('header-container');
    const user = auth.getUser();

    if (!user) {
        sidebar.classList.add('hidden');
        header.classList.add('hidden');
        return;
    }

    sidebar.classList.remove('hidden');
    header.classList.remove('hidden');

    // Sidebar State Classes
    const sidebarWidthClass = isSidebarCollapsed ? 'w-20' : 'w-64';
    const hideTextClass = isSidebarCollapsed ? 'hidden' : 'block';
    const justifyClass = isSidebarCollapsed ? 'justify-center' : '';
    const pxClass = isSidebarCollapsed ? 'px-2' : 'px-6';

    // RENDER SIDEBAR
    sidebar.innerHTML = `
        <div class="flex flex-col ${sidebarWidthClass} bg-brand-dark text-white h-full transition-all duration-300 ease-in-out relative">
            
            <!-- Brand / Header -->
            <div class="${pxClass} py-6 border-b border-gray-700 flex items-center ${justifyClass} h-20">
                <div class="flex items-center gap-3">
                     <div class="w-8 h-8 min-w-[2rem] rounded bg-brand-red flex items-center justify-center font-bold text-white text-sm">IM</div>
                     <span class="font-header font-bold text-lg tracking-wide whitespace-nowrap ${hideTextClass}">PARTNER</span>
                </div>
                <!-- Collapse Button (Desktop) -->
                <button id="sidebar-toggle" class="absolute -right-3 top-8 bg-white text-gray-600 rounded-full p-1 shadow-md hover:bg-gray-100 hidden md:flex border border-gray-200 z-50">
                    <svg class="w-3 h-3 transform ${isSidebarCollapsed ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
            </div>
            
            <!-- Navigation -->
            <nav class="flex-1 overflow-y-auto overflow-x-hidden py-4">
                <ul class="space-y-1 px-2">
                    ${renderMenuItem('dashboard', 'Dashboard', 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>', user, hideTextClass)}
                    ${renderMenuItem('ecosystem', 'Ecosistema', 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', user, hideTextClass)}
                    ${renderMenuItem('analytics', 'Ind. Analíticos', 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', user, hideTextClass)}
                    ${renderMenuItem('tickets', 'Tickets Op.', 'M15 5v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h8a2 2 0 012 2zm0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', user, hideTextClass)}
                    ${renderMenuItem('ot', 'Órdenes de T.', 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01', user, hideTextClass)}
                    ${renderMenuItem('bitacora', 'Bitácora', 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', user, hideTextClass)}
                    ${renderMenuItem('planning', 'Planificación', 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', user, hideTextClass)}
                    ${renderMenuItem('premium', 'Premium', 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z', user, hideTextClass, 'text-yellow-400 hover:text-yellow-300')}
                    ${user.role === 'fundador' ? renderMenuItem('admin-clients', 'Clientes', 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', user, hideTextClass, 'text-red-400 hover:text-red-300') : ''}
                </ul>
            </nav>

            <!-- User Profile / Footer -->
            <div class="px-2 py-4 border-t border-gray-700">
                <div class="flex items-center gap-3 ${justifyClass}">
                    <img src="${user.avatar}" alt="Avatar" class="w-8 h-8 rounded-full border border-gray-600">
                    <div class="flex-1 min-w-0 ${hideTextClass}">
                        <p class="text-xs text-brand-gray truncate">Conectado</p>
                    </div>
                </div>
                 <button id="logout-btn" class="mt-4 w-full text-center ${isSidebarCollapsed ? '' : 'text-left px-2'} text-gray-400 hover:text-white flex items-center ${justifyClass} gap-2 group" title="Cerrar Sesión">
                    <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    <span class="text-xs ${hideTextClass}">Salir</span>
                </button>
            </div>
        </div>
    `;

    // RENDER HEADER
    // Get current Date Label
    const dateLabel = globalState.getDateRange().label;

    header.innerHTML = `
        <div class="px-6 py-3 bg-white border-b border-gray-200 shadow-sm z-10 relative">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                <!-- 1. Client & Plant Context (Left) -->
                <div class="md:col-span-4 flex flex-col justify-center">
                    <div class="flex items-center gap-2">
                         <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Cliente</span>
                         <span class="text-sm font-bold text-gray-800">${user.clientId ? 'Minera Los Pelambres' : 'Demo Operaciones'}</span>
                    </div>
                    <div class="flex items-center gap-2">
                         <span class="text-xs font-bold text-gray-400 uppercase tracking-wider w-[45px]">Unidad</span>
                         <span class="text-xs text-gray-600">Planta Concentradora - Línea 2</span>
                    </div>
                </div>

                <!-- 2. Search (Center) -->
                <div class="md:col-span-4 flex justify-center">
                    <div class="relative w-full max-w-md">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <input id="global-search" type="text" 
                            class="block w-full pl-10 pr-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all" 
                            placeholder="Buscar activo, ticket #ID, OT #ID...">
                    </div>
                </div>

                <!-- 3. Actions: Date & Notify (Right) -->
                <div class="md:col-span-4 flex items-center justify-end gap-4">
                    
                    <!-- Date Filter -->
                    <div class="relative group">
                        <button class="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
                            <svg class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <span id="date-range-label">${dateLabel}</span>
                            <svg class="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        <div class="absolute top-full right-0 mt-1 w-48 bg-white rounded-md shadow-xl border border-gray-100 hidden group-hover:block py-1 z-50">
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-red" onclick="updateDateFilter('currentMonth')">Mes Actual</a>
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-red" onclick="updateDateFilter('last30')">Últimos 30 días</a>
                            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-red" onclick="updateDateFilter('last6Months')">Últimos 6 Meses</a>
                        </div>
                    </div>

                    <!-- Notification Bell -->
                    <button id="notify-bell" class="relative p-2 text-gray-400 hover:text-brand-red transition-colors group">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        <span class="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">3</span>
                        
                        <!-- Dropdown (Mock) -->
                         <div class="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 hidden group-hover:block z-50 overflow-hidden text-left">
                            <div class="px-4 py-2 bg-gray-50 border-b border-gray-100 font-bold text-xs text-gray-500 uppercase">Notificaciones (3)</div>
                            <div class="divide-y divide-gray-100">
                                <div class="px-4 py-3 hover:bg-red-50 cursor-pointer">
                                    <p class="text-xs font-bold text-gray-800">Alerta MTTR Crítico</p>
                                    <p class="text-[10px] text-gray-500">Molino SAG ha superado umbral.</p>
                                </div>
                                <div class="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                                    <p class="text-xs font-bold text-gray-800">Nueva OT Asignada</p>
                                    <p class="text-[10px] text-gray-500">OT-5022 para revisión.</p>
                                </div>
                            </div>
                        </div>
                    </button>

                </div>
            </div>
        </div>
    `;

    // Attach Logout
    document.getElementById('logout-btn')?.addEventListener('click', () => {
        auth.logout();
    });

    // Sidebar Toggle Event
    document.getElementById('sidebar-toggle')?.addEventListener('click', window.toggleSidebar);

    // Initial Interaction Setup
    setTimeout(() => {
        setupSearchLogic();
    }, 100);
}

// Helper to render sidebar items
function renderMenuItem(hash, label, iconPath, user, hideTextClass, customClass = '') {
    if (!auth.canAccess(hash)) return '';

    const active = window.location.hash === `#${hash}`;
    const baseClass = active ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:bg-gray-800 hover:text-white';
    const textColor = active ? '' : customClass; // Apply custom color if provided and not active

    return `
        <li>
            <a href="#${hash}" class="group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${baseClass} ${textColor}" title="${label}">
                <svg class="w-5 h-5 flex-shrink-0 ${active ? 'text-brand-red' : 'group-hover:text-white'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}"></path>
                </svg>
                <span class="ml-3 truncate ${hideTextClass} transition-opacity duration-200">${label}</span>
            </a>
        </li>
    `;
}

// Subscribe to global state to update the date label instantly without full re-render
globalState.subscribe((range) => {
    const label = document.getElementById('date-range-label');
    if (label) label.innerText = range.label;
});

// LOGIC FUNCTIONS
function setupSearchLogic() {
    const input = document.getElementById('global-search');
    if (!input) return;

    // Prevent duplicate listeners if strict mode makes this tricky, but for now just add
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const term = input.value.trim().toLowerCase();
            if (term) {
                alert(`IM Partner Search:\n\nEncontramos resultados para "${term}" en:\n- 1 Activo (Molino SAG)\n- 2 Tickets recientes\n\n(Funcionalidad Demo)`);
                input.value = '';
            }
        }
    });
}
