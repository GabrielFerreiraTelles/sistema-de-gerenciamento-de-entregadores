// Página de Login

function renderLoginPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="login-container">
            <div class="login-box">
                <h1>Controle de Pedidos</h1>
                <form id="login-form">
                    <div class="form-group">
                        <label for="nome">Nome</label>
                        <input type="text" id="nome" name="nome" required>
                    </div>
                    <div class="form-group">
                        <label for="perfil">Perfil</label>
                        <select id="perfil" name="perfil" required>
                            <option value="Administrador">Administrador</option>
                            <option value="Entregador">Entregador</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary btn-full">Entrar</button>
                </form>
            </div>
        </div>
    `;

    const form = document.getElementById('login-form');
    form.addEventListener('submit', handleLogin);
}

function handleLogin(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const perfil = document.getElementById('perfil').value;

    if (!nome) {
        showError('Digite o nome!');
        return;
    }

    let entregadorId;
    if (perfil === 'Entregador') {
        const entregadores = getEntregadores();
        const entregador = entregadores.find(e => e.nome.toLowerCase() === nome.toLowerCase());
        if (!entregador) {
            showError('Entregador não encontrado!');
            return;
        }
        entregadorId = entregador.id;
    }

    const usuario = {
        id: Date.now().toString(),
        nome,
        perfil,
        entregadorId,
    };

    saveUsuario(usuario);
    renderApp();
}

// Registrar handler
router.registerPageHandler('login', renderLoginPage);
window.renderLoginPage = renderLoginPage;

