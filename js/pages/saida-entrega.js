// Página de Saída para Entrega

function renderSaidaEntregaPage() {
    const pedidos = getPedidos();
    const entregadores = getEntregadores();
    const pedidosDisponiveis = pedidos.filter(p => !p.statusEntrega);

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>Saída para Entrega</h2>
        <form id="saida-form" class="form-container" style="max-width: 800px;">
            <div class="form-group">
                <label for="entregador">Selecionar Entregador *</label>
                <select id="entregador" name="entregador" required>
                    <option value="">Selecione um entregador</option>
                    ${entregadores.filter(e => e.ativo).map(e => `
                        <option value="${e.id}">${e.nome}</option>
                    `).join('')}
                </select>
            </div>

            <div class="form-group">
                <label>Selecionar Pedidos *</label>
                ${pedidosDisponiveis.length === 0 ? `
                    <div class="info-box">
                        Nenhum pedido disponível para entrega.
                    </div>
                ` : `
                    <div class="scrollable" id="pedidos-list">
                        ${pedidosDisponiveis.map(pedido => `
                            <label class="checkbox-item" data-pedido-id="${pedido.id}">
                                <input type="checkbox" value="${pedido.id}" class="pedido-checkbox">
                                <div style="flex: 1;">
                                    <div class="text-bold">${pedido.nomeCliente}</div>
                                    <div class="text-muted">
                                        ${pedido.tipoMarmita} - ${pedido.quantidade}x - R$ ${pedido.valorTotal.toFixed(2)} - ${pedido.formaPagamento}
                                    </div>
                                    <div class="text-muted" style="font-size: 0.75rem;">
                                        ${pedido.endereco}
                                    </div>
                                </div>
                            </label>
                        `).join('')}
                    </div>
                `}
            </div>

            <div id="resumo-saida" style="display: none;">
                <div class="info-box-highlight">
                    <div style="margin-bottom: 0.5rem;">
                        <strong>Data e Hora da Saída:</strong> ${formatDate(new Date().toISOString(), 'dd/MM/yyyy às HH:mm')}
                    </div>
                    <div style="margin-bottom: 0.5rem;">
                        <strong>Pedidos Selecionados:</strong> <span id="qtd-pedidos">0</span>
                    </div>
                    <div class="text-large text-bold" style="color: #667eea;">
                        <strong>Valor Total em Dinheiro:</strong> R$ <span id="valor-dinheiro">0.00</span>
                    </div>
                </div>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="btn-registrar" disabled>
                Registrar Saída
            </button>
        </form>
    `;

    // Event listeners
    const form = document.getElementById('saida-form');
    const checkboxes = document.querySelectorAll('.pedido-checkbox');
    const btnRegistrar = document.getElementById('btn-registrar');
    const entregadorSelect = document.getElementById('entregador');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateResumo);
        checkbox.addEventListener('change', function() {
            const item = this.closest('.checkbox-item');
            if (this.checked) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        });
    });

    entregadorSelect.addEventListener('change', updateResumo);

    form.addEventListener('submit', handleSubmitSaida);
}

function updateResumo() {
    const checkboxes = document.querySelectorAll('.pedido-checkbox:checked');
    const entregador = document.getElementById('entregador').value;
    const pedidos = getPedidos();
    
    const pedidosSelecionados = Array.from(checkboxes).map(cb => cb.value);
    const valorTotalDinheiro = pedidosSelecionados
        .map(id => pedidos.find(p => p.id === id))
        .filter(p => p && p.formaPagamento === 'Dinheiro')
        .reduce((sum, p) => sum + (p?.valorTotal || 0), 0);

    const resumo = document.getElementById('resumo-saida');
    const qtdPedidos = document.getElementById('qtd-pedidos');
    const valorDinheiro = document.getElementById('valor-dinheiro');
    const btnRegistrar = document.getElementById('btn-registrar');

    if (pedidosSelecionados.length > 0 && entregador) {
        resumo.style.display = 'block';
        qtdPedidos.textContent = pedidosSelecionados.length;
        valorDinheiro.textContent = valorTotalDinheiro.toFixed(2);
        btnRegistrar.disabled = false;
    } else {
        resumo.style.display = 'none';
        btnRegistrar.disabled = true;
    }
}

function handleSubmitSaida(e) {
    e.preventDefault();

    const entregadorId = document.getElementById('entregador').value;
    const checkboxes = document.querySelectorAll('.pedido-checkbox:checked');
    const pedidosIds = Array.from(checkboxes).map(cb => cb.value);

    if (!entregadorId) {
        showError('Selecione um entregador!');
        return;
    }

    if (pedidosIds.length === 0) {
        showError('Selecione pelo menos um pedido!');
        return;
    }

    const pedidos = getPedidos();
    const valorTotalDinheiro = pedidosIds
        .map(id => pedidos.find(p => p.id === id))
        .filter(p => p?.formaPagamento === 'Dinheiro')
        .reduce((sum, p) => sum + (p?.valorTotal || 0), 0);

    const saida = {
        entregadorId,
        pedidosIds,
        dataHoraSaida: new Date().toISOString(),
        valorTotalDinheiro,
        valorEsperadoRetorno: valorTotalDinheiro,
    };

    addSaidaEntrega(saida);
    showSuccess('Saída para entrega registrada com sucesso!');
    router.navigate('saida-entrega');
}

router.registerPageHandler('saida-entrega', renderSaidaEntregaPage);

