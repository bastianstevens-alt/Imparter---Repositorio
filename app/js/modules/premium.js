import { auth } from '../core/auth.js';

export function render(container) {
    const user = auth.getUser();
    // Demo Logic: Only 'Fundador' has premium unlocked
    const isPremium = user.role === 'fundador';

    container.innerHTML = `
        <!-- Header -->
        <div class="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3">
                <div class="p-3 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg shadow-lg">
                    <svg class="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                </div>
                <div>
                    <h1 class="text-2xl font-header font-bold text-gray-900">Personalización & Control</h1>
                    <p class="text-gray-500">Adapte IM Partner a su realidad operativa.</p>
                </div>
            </div>
             ${isPremium ?
            '<span class="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full border border-yellow-200 uppercase tracking-wide">Premium Habilitado</span>' :
            '<button class="px-4 py-2 bg-brand-red text-white text-sm font-bold rounded shadow-lg hover:bg-red-700">Actualizar Plan</button>'
        }
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <!-- Left: Configuration Panel -->
            <div class="lg:col-span-1 space-y-6">
                <!-- Dashboards -->
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                     ${!isPremium ? '<div class="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex items-center justify-center"><span class="text-sm font-bold text-gray-500 flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg> Bloqueado</span></div>' : ''}
                    
                    <h3 class="font-header font-semibold text-gray-900 mb-4">Vistas Personalizadas</h3>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-brand-red cursor-pointer bg-gray-50">
                            <span class="text-sm font-medium text-gray-700">Dashboard Gerencia Planta</span>
                            <span class="text-xs text-green-600 font-bold">Activa</span>
                        </div>
                        <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-brand-red cursor-pointer">
                            <span class="text-sm font-medium text-gray-700">Dashboard Mantenimiento</span>
                            <span class="text-xs text-gray-400">Configurar</span>
                        </div>
                        <button class="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-brand-red hover:text-brand-red font-medium transition-colors">
                            + Crear Nueva Vista
                        </button>
                    </div>
                </div>

                <!-- Reports -->
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 class="font-header font-semibold text-gray-900 mb-4">Reportes Automatizados</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Resumen Semanal Ejecutiva</p>
                                <p class="text-xs text-gray-400">Lunes, 08:00 AM</p>
                            </div>
                            <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                <input type="checkbox" name="toggle" id="toggle1" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-brand-red"/>
                                <label for="toggle1" class="toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer checked:bg-brand-red"></label>
                            </div>
                        </div>
                         <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm font-medium text-gray-900">Alerta de Costos Críticos</p>
                                <p class="text-xs text-gray-400">Trigger: > 90% Presupuesto</p>
                            </div>
                            <div class="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                <input type="checkbox" checked name="toggle" id="toggle2" class="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-brand-red"/>
                                <label for="toggle2" class="toggle-label block overflow-hidden h-5 rounded-full bg-brand-red cursor-pointer"></label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right: Preview Area -->
            <div class="lg:col-span-2 space-y-6">
                <div class="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[400px] text-center">
                    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>
                    </div>
                    <h3 class="text-lg font-bold text-gray-900">Editor de Vistas Drag & Drop</h3>
                    <p class="text-gray-500 max-w-sm mx-auto mt-2">
                        En la versión completa, podrá arrastrar KPIs, gráficos y tablas para construir el tablero exacto que su operación necesita.
                    </p>
                    <button class="mt-6 px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-black transition-colors">
                        Iniciar Editor (Demo)
                    </button>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                     <div class="p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-3">
                         <div class="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-brand-red font-bold">PDF</div>
                         <div>
                             <p class="text-sm font-bold text-gray-900">Plantillas Exportables</p>
                             <p class="text-xs text-gray-500">Diseñe sus reportes corporativos.</p>
                         </div>
                     </div>
                     <div class="p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-3">
                         <div class="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-blue-600 font-bold">API</div>
                         <div>
                             <p class="text-sm font-bold text-gray-900">Conectores de Datos</p>
                             <p class="text-xs text-gray-500">Integre SAP, ERP, SCADA.</p>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    `;
}
