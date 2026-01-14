// Página de Gerenciar Entregadores

function renderGerenciarEntregadoresPage() {
    const entregadores = getEntregadores();

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>Gerenciar Entregadores</h2>
        
        <div class="card" style="margin-bottom: 2rem; max-width: 500px;">
            <h3 style="margin-bottom: 1rem;">Cadastrar Novo Entregador</h3>
            <form id="entregador-form">
                <div class="form-group">
                    <label for="nome-entregador">Nome do Entregador</label>
                    <input type="text" id="nome-entregador" name="nome" required>
                </div>
                <button type="submit" class="btn btn-primary">Cadastrar</button>
            </form>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 1rem;">Entregadores Cadastrados</h3>
            ${entregadores.length === 0 ? `
                <p class="text-muted">Nenhum entregador cadastrado ainda.</p>
            ` : `
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${entregadores.map(entregador => `
                                <tr>
                                    <td>${entregador.nome}</td>
                                    <td>
                                        <span class="badge ${entregador.ativo ? 'badge-success' : 'badge-danger'}">
                                            ${entregador.ativo ? 'Ativo' : 'Inativo'}
                                        </span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `}
        </div>
    `;

    const form = document.getElementById('entregador-form');
    form.addEventListener('submit', handleSubmitEntregador);
}

function handleSubmitEntregador(e) {
    e.preventDefault();

    const nome = document.getElementById('nome-entregador').value.trim();

    if (!nome) {
        showError('Digite o nome do entregador!');
        return;
    }

    addEntregador({
        nome,
        ativo: true,
    });

    e.target.reset();
    showSuccess('Entregador cadastrado com sucesso!');
    router.navigate('gerenciar-entregadores');
}

router.registerPageHandler('gerenciar-entregadores', renderGerenciarEntregadoresPage);

