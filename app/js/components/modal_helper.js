export class ModalHelper {
    static show(options) {
        const { title, content, onConfirm, confirmText = 'Guardar', width = 'max-w-2xl' } = options;

        // Remove existing modal if any
        const existing = document.getElementById('global-modal');
        if (existing) existing.remove();

        const modalHtml = `
            <div id="global-modal" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                    
                    <!-- Background overlay -->
                    <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" id="modal-backdrop"></div>

                    <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                    <!-- Modal Panel -->
                    <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full ${width}">
                        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                            <div class="flex justify-between items-start mb-4">
                                <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">${title}</h3>
                                <button type="button" class="text-gray-400 hover:text-gray-500 focus:outline-none" id="modal-close-x">
                                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>
                            <div class="mt-2">
                                ${content}
                            </div>
                        </div>
                        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                            <button type="button" id="modal-confirm-btn" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-brand-red text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red sm:ml-3 sm:w-auto sm:text-sm">
                                ${confirmText}
                            </button>
                            <button type="button" id="modal-cancel-btn" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // Event Listeners
        document.getElementById('modal-backdrop').addEventListener('click', ModalHelper.close);
        document.getElementById('modal-close-x').addEventListener('click', ModalHelper.close);
        document.getElementById('modal-cancel-btn').addEventListener('click', ModalHelper.close);

        document.getElementById('modal-confirm-btn').addEventListener('click', () => {
            if (onConfirm) onConfirm();
        });
    }

    static close() {
        const modal = document.getElementById('global-modal');
        if (modal) modal.remove();
    }
}
