// Página de Cadastro de Pedido

function renderCadastroPedidoPage() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>Cadastro de Pedido</h2>
        <form id="pedido-form" class="form-container">
            <div class="form-group">
                <label for="tipo-marmita">Tipo de Marmita *</label>
                <select id="tipo-marmita" name="tipoMarmita" required>
                    <option value="Pequena">Pequena</option>
                    <option value="Média" selected>Média</option>
                    <option value="Grande">Grande</option>
                    <option value="Comida separada">Comida separada</option>
                </select>
            </div>

            <div class="form-group">
                <label for="quantidade">Quantidade *</label>
                <input type="number" id="quantidade" name="quantidade" min="1" value="1" required>
            </div>

            <div class="form-group">
                <label for="valor-total">Valor Total (R$) *</label>
                <input type="number" id="valor-total" name="valorTotal" min="0" step="0.01" required>
            </div>

            <div class="form-group">
                <label for="forma-pagamento">Forma de Pagamento *</label>
                <select id="forma-pagamento" name="formaPagamento" required>
                    <option value="Dinheiro">Dinheiro</option>
                    <option value="Pix">Pix</option>
                </select>
            </div>

            <div class="form-group">
                <label for="nome-cliente">Nome do Cliente *</label>
                <input type="text" id="nome-cliente" name="nomeCliente" required>
            </div>

            <div class="form-group">
                <label for="endereco">Endereço *</label>
                <textarea id="endereco" name="endereco" rows="3" required></textarea>
            </div>

            <div class="form-group">
                <label for="telefone">Telefone (opcional)</label>
                <input type="tel" id="telefone" name="telefone">
            </div>

            <button type="submit" class="btn btn-primary btn-full">Cadastrar Pedido</button>
        </form>
    `;

    const form = document.getElementById('pedido-form');
    form.addEventListener('submit', handleSubmitPedido);
}

function handleSubmitPedido(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const pedido = {
        tipoMarmita: formData.get('tipoMarmita'),
        quantidade: parseInt(formData.get('quantidade')),
        valorTotal: parseFloat(formData.get('valorTotal')),
        formaPagamento: formData.get('formaPagamento'),
        nomeCliente: formData.get('nomeCliente').trim(),
        endereco: formData.get('endereco').trim(),
        telefone: formData.get('telefone').trim() || undefined,
    };

    if (!pedido.nomeCliente || !pedido.endereco || pedido.valorTotal <= 0) {
        showError('Preencha todos os campos obrigatórios!');
        return;
    }

    addPedido(pedido);
    e.target.reset();
    document.getElementById('quantidade').value = '1';
    showSuccess('Pedido cadastrado com sucesso!');
}

router.registerPageHandler('cadastro-pedido', renderCadastroPedidoPage);

