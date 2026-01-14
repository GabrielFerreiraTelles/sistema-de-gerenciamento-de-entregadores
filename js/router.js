// Sistema de roteamento simples

let currentRoute = 'login';

const routes = {
    login: 'js/pages/login.js',
    'cadastro-pedido': 'js/pages/cadastro-pedido.js',
    'saida-entrega': 'js/pages/saida-entrega.js',
    'controle-entregador': 'js/pages/controle-entregador.js',
    'retorno-entregador': 'js/pages/retorno-entregador.js',
    relatorio: 'js/pages/relatorio.js',
    'gerenciar-entregadores': 'js/pages/gerenciar-entregadores.js',
};

const pageHandlers = {};

// Tornar pageHandlers acessível globalmente para app.js
window.pageHandlers = pageHandlers;

function navigate(route) {
    if (routes[route] && pageHandlers[route]) {
        currentRoute = route;
        renderPage();
        updateMenu();
    }
}

function renderPage() {
    const handler = pageHandlers[currentRoute];
    if (handler && typeof handler === 'function') {
        handler();
        // Converter tabelas em cards após renderizar a página
        setTimeout(() => {
            if (window.initTableToCards) {
                initTableToCards();
            }
        }, 100);
    }
}

function updateMenu() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.route === currentRoute) {
            item.classList.add('active');
        }
    });
}

function registerPageHandler(route, handler) {
    pageHandlers[route] = handler;
}

// Exportar para uso global
window.router = {
    navigate,
    registerPageHandler,
    getCurrentRoute: () => currentRoute,
};

