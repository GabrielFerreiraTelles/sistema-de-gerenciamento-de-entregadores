// Componente principal da aplicação

function renderApp() {
    const usuario = getUsuario();
    
    if (!usuario) {
        renderLogin();
        return;
    }

    renderLayout(usuario);
}

function renderLogin() {
    const app = document.getElementById('app');
    app.innerHTML = '';
    
    // Carregar página de login
    if (window.renderLoginPage) {
        window.renderLoginPage();
    } else {
        router.navigate('login');
    }
}

function renderLayout(usuario) {
    const app = document.getElementById('app');
    
    const isAdmin = usuario.perfil === 'Administrador';
    
    // Definir itens do menu com categorias
    const menuItems = [];
    
    if (isAdmin) {
        // Seção: Gestão de Pedidos (Admin)
        menuItems.push(
            { 
                route: 'cadastro-pedido', 
                label: 'Cadastro de Pedidos', 
                category: 'gestao'
            },
            { 
                route: 'saida-entrega', 
                label: 'Saída para Entrega', 
                category: 'gestao'
            },
            { 
                route: 'retorno-entregador', 
                label: 'Retorno do Entregador', 
                category: 'gestao'
            }
        );
    }
    
    // Seção: Controle (Todos)
    menuItems.push({
        route: 'controle-entregador',
        label: isAdmin ? 'Controle de Pedidos' : 'Meus Pedidos',
        category: 'controle'
    });
    
    if (isAdmin) {
        // Seção: Relatórios e Gestão (Admin)
        menuItems.push(
            { 
                route: 'relatorio', 
                label: 'Relatório', 
                category: 'relatorios'
            },
            { 
                route: 'gerenciar-entregadores', 
                label: 'Gerenciar Entregadores', 
                category: 'configuracao'
            }
        );
    }

    app.innerHTML = `
        <header class="header">
            <div class="header-content">
                <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <h1>Controle de Pedidos</h1>
                <div class="header-user">
                    <span class="header-user-name">${usuario.nome}</span>
                    <span class="header-user-role">${usuario.perfil}</span>
                </div>
            </div>
        </header>
        <div class="sidebar-overlay" id="sidebar-overlay"></div>
        <div class="container">
            <nav class="sidebar" id="sidebar">
                <div class="sidebar-header">
                    <div class="sidebar-user-info">
                        <div class="sidebar-user-avatar">${usuario.nome.charAt(0).toUpperCase()}</div>
                        <div class="sidebar-user-details">
                            <div class="sidebar-user-name">${usuario.nome}</div>
                            <div class="sidebar-user-role">${usuario.perfil}</div>
                        </div>
                    </div>
                </div>
                <div class="sidebar-menu">
                    ${isAdmin ? `
                        <div class="menu-section">
                            <div class="menu-section-title">Gestão de Pedidos</div>
                            ${menuItems.filter(item => item.category === 'gestao').map(item => `
                                <button class="menu-item" data-route="${item.route}" onclick="router.navigate('${item.route}'); closeMobileMenu();">
                                    <span class="menu-item-label">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                        
                        <div class="menu-section">
                            <div class="menu-section-title">Controle</div>
                            ${menuItems.filter(item => item.category === 'controle').map(item => `
                                <button class="menu-item" data-route="${item.route}" onclick="router.navigate('${item.route}'); closeMobileMenu();">
                                    <span class="menu-item-label">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                        
                        <div class="menu-section">
                            <div class="menu-section-title">Relatórios</div>
                            ${menuItems.filter(item => item.category === 'relatorios').map(item => `
                                <button class="menu-item" data-route="${item.route}" onclick="router.navigate('${item.route}'); closeMobileMenu();">
                                    <span class="menu-item-label">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                        
                        <div class="menu-section">
                            <div class="menu-section-title">Configurações</div>
                            ${menuItems.filter(item => item.category === 'configuracao').map(item => `
                                <button class="menu-item" data-route="${item.route}" onclick="router.navigate('${item.route}'); closeMobileMenu();">
                                    <span class="menu-item-label">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="menu-section">
                            ${menuItems.map(item => `
                                <button class="menu-item" data-route="${item.route}" onclick="router.navigate('${item.route}'); closeMobileMenu();">
                                    <span class="menu-item-label">${item.label}</span>
                                </button>
                            `).join('')}
                        </div>
                    `}
                </div>
                <div class="sidebar-footer">
                    <button class="menu-item menu-item-logout" onclick="handleLogout(); closeMobileMenu();">
                        <span class="menu-item-label">Sair</span>
                    </button>
                </div>
            </nav>
            <main class="main-content" id="main-content">
                <!-- Conteúdo da página será renderizado aqui -->
            </main>
        </div>
    `;

    // Adicionar eventos do menu mobile
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }

    if (overlay) {
        overlay.addEventListener('click', closeMobileMenu);
    }

    // Renderizar página inicial após um pequeno delay para garantir que os handlers estão registrados
    const initialRoute = menuItems.length > 0 ? menuItems[0].route : 'controle-entregador';
    setTimeout(() => {
        if (window.pageHandlers && window.pageHandlers[initialRoute]) {
            router.navigate(initialRoute);
        }
    }, 100);
}

function handleLogout() {
    logout();
    renderApp();
}

// Função auxiliar para formatar data
function formatDate(dateString, format = 'dd/MM/yyyy HH:mm') {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    if (format.includes('às')) {
        return `${day}/${month}/${year} às ${hours}:${minutes}`;
    }
    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

function isToday(dateString) {
    try {
        const date = new Date(dateString);
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    } catch {
        return false;
    }
}

// Funções do menu mobile
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const menuToggle = document.getElementById('menu-toggle');
    
    if (sidebar && overlay && menuToggle) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        menuToggle.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
    }
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const menuToggle = document.getElementById('menu-toggle');
    
    if (sidebar && overlay && menuToggle) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Exportar funções globais
window.renderApp = renderApp;
window.handleLogout = handleLogout;
window.formatDate = formatDate;
window.isToday = isToday;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;

