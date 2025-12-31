import { auth } from './core/auth.js';
import { router } from './core/router.js';
import { renderLayout } from './components/layout.js';

async function init() {
    auth.check();
    renderLayout(); // Initial render

    // Re-render layout on hash change to update active state
    window.addEventListener('hashchange', () => renderLayout());

    await router.init();
}

init();
