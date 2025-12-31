import { auth } from './auth.js';

const routes = {
    'login': { title: 'Iniciar Sesión', module: '../modules/login.js' },
    'dashboard': { title: 'Dashboard General', module: '../modules/dashboard.js' },
    'ecosystem': { title: 'Ecosistema de Soluciones', module: '../modules/ecosystem.js' },
    'analytics': { title: 'Indicadores Analíticos', module: '../modules/analytics.js' },
    'tickets': { title: 'Tickets Operativos', module: '../modules/tickets.js' },
    'ot': { title: 'Órdenes de Trabajo', module: '../modules/ot.js' },
    'bitacora': { title: 'Bitácora Técnica', module: '../modules/bitacora.js' },
    'planning': { title: 'Planificación', module: '../modules/planning.js' },
    'premium': { title: 'Capa Premium', module: '../modules/premium.js' },
    'admin-clients': { title: 'Gestión de Clientes', module: '../modules/admin_clients.js' } // For Founder
};

class Router {
    constructor() {
        this.contentContainer = document.getElementById('content');
    }

    async init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();
    }

    async handleRoute() {
        let hash = window.location.hash.replace('#', '');

        if (!hash) {
            hash = 'login';
        }

        if (!auth.check() && hash !== 'login') {
            window.location.hash = '#login';
            return;
        }

        // If logged in and at login page, go to dashboard
        if (auth.check() && hash === 'login') {
            window.location.hash = '#dashboard';
            return;
        }

        const route = routes[hash];

        if (route) {
            // Check permissions? (Can implement here)
            this.loadModule(route);
        } else {
            this.contentContainer.innerHTML = `<h1 class="text-2xl text-red-600">404 - Página no encontrada</h1>`;
        }
    }

    async loadModule(route) {
        try {
            // Clear content
            this.contentContainer.innerHTML = '<div class="text-gray-500">Cargando...</div>';

            // Dynamic import
            const module = await import(route.module);

            // Render
            this.contentContainer.innerHTML = '';
            module.render(this.contentContainer);

            // Update Title
            document.title = `IM PARTNER - ${route.title}`;

        } catch (error) {
            console.error('Error loading module:', error);
            this.contentContainer.innerHTML = `<div class="p-4 bg-red-50 text-red-700">Error cargando el módulo: ${route.title}</div>`;
        }
    }
}

export const router = new Router();
