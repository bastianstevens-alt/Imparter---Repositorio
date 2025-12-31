import { USERS } from './data.js';

class Auth {
    constructor() {
        this.currentUser = null;
    }

    login(role) {
        // Simulate login by finding the first user with the role
        this.currentUser = USERS.find(u => u.role === role);
        if (this.currentUser) {
            localStorage.setItem('im_partner_user', JSON.stringify(this.currentUser));
            window.location.hash = '#dashboard';
            window.location.reload(); // Simple reload to refresh context
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('im_partner_user');
        window.location.hash = '#login';
        window.location.reload();
    }

    check() {
        const stored = localStorage.getItem('im_partner_user');
        if (stored) {
            this.currentUser = JSON.parse(stored);
            return true;
        }
        return false;
    }

    getUser() {
        return this.currentUser;
    }

    canAccess(module) {
        if (!this.currentUser) return false;
        // Simple permission logic based on role
        const role = this.currentUser.role;

        if (role === 'fundador') return true;

        if (role === 'gerente') {
            return ['dashboard', 'ecosystem', 'premium'].includes(module);
        }

        if (role === 'admin') {
            return ['dashboard', 'tickets', 'ot', 'ecosystem', 'planning', 'bitacora'].includes(module);
        }

        if (role === 'tecnico') {
            return ['ot', 'bitacora', 'planning'].includes(module);
        }

        return false;
    }
}

export const auth = new Auth();
