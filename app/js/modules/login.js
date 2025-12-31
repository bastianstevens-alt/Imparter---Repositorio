import { auth } from '../core/auth.js';
import { USERS } from '../core/data.js';

export function render(container) {
    container.innerHTML = `
        <div class="min-h-[80vh] flex flex-col items-center justify-center">
            <div class="mb-8 text-center">
                 <div class="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-brand-red text-white text-2xl font-bold mb-4">IM</div>
                 <h1 class="text-3xl font-header font-bold text-gray-900">IM PARTNER</h1>
                 <p class="text-gray-500 tracking-widest mt-2 uppercase text-xs">Decision Operating System</p>
            </div>
            
            <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
                <h2 class="text-center text-xl font-medium text-gray-800 mb-6">Seleccionar Rol (Simulación)</h2>
                
                <div class="space-y-3">
                    ${USERS.map(user => `
                        <button class="login-btn w-full flex items-center gap-4 p-3 rounded-lg border border-gray-200 hover:border-brand-red hover:bg-red-50 transition-all group" data-role="${user.role}">
                            <img src="${user.avatar}" class="w-10 h-10 rounded-full" alt="${user.name}">
                            <div class="text-left">
                                <p class="font-semibold text-gray-900 group-hover:text-brand-red">${user.name}</p>
                                <p class="text-xs text-gray-500 capitalize">${user.role}</p>
                            </div>
                            <div class="ml-auto text-gray-400 group-hover:text-brand-red">→</div>
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    // Attach events
    container.querySelectorAll('.login-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const role = btn.dataset.role;
            auth.login(role);
        });
    });
}
