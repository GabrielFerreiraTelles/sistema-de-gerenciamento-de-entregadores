// Página de Retorno do Entregador

function renderRetornoEntregadorPage() {
    const saidasEntrega = getSaidasEntrega();
    const entregadores = getEntregadores();
    const saidasPendentes = saidasEntrega.filter(s => !s.dataHoraRetorno);

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>Retorno do Entregador</h2>
        ${saidasPendentes.length === 0 ? `
            <div class="card">
                <div class="empty-state">
                    <p>Nenhuma saída pendente de retorno.</p>
                </div>
            </div>
        ` : `
            <form id="retorno-form" class="form-container" style="max-width: 800px;">
                <div class="form-group">
                    <label for="saida">Selecionar Saída *</label>
                    <select id="saida" name="saida" required>
                        <option value="">Selecione uma saída</option>
                        ${saidasPendentes.map(saida => {
                            const entregadorNome = entregadores.find(e => e.id === saida.entregadorId)?.nome || 'N/A';
                            const valorTexto = saida.valorTotalDinheiro === 0 ? 'Pix apenas' : `R$ ${saida.valorTotalDinheiro.toFixed(2)}`;
                            return `
                                <option value="${saida.id}">
                                    ${entregadorNome} - ${formatDate(saida.dataHoraSaida)} - ${valorTexto}
                                </option>
                            `;
                        }).join('')}
                    </select>
                </div>

                <div id="info-saida" style="display: none;">
                    <div class="info-box-highlight">
                        <h3 style="margin-bottom: 1rem;">Informações da Saída</h3>
                        <div id="info-content"></div>
                    </div>
                </div>

                <div id="pix-only-message" style="display: none;">
                    <div class="info-box-success">
                        <div class="text-large text-bold" style="margin-bottom: 0.5rem; color: #155724;">
                            Todos os pedidos são pagos via Pix
                        </div>
                        <div class="text-muted">
                            Não há dinheiro para retornar. Clique no botão abaixo para finalizar a entrega.
                        </div>
                    </div>
                </div>

                <div class="form-group" id="valor-retornado-group">
                    <label for="valor-retornado">Valor que Voltou (R$) *</label>
                    <input type="number" id="valor-retornado" name="valorRetornado" min="0" step="0.01">
                </div>

                <div id="diferenca-box" style="display: none;"></div>

                <button type="submit" class="btn btn-primary btn-full" id="btn-registrar-retorno" disabled>
                    Registrar Retorno
                </button>
            </form>
        `}

        ${renderHistoricoRetornos()}
    `;

    // Event listeners
    const saidaSelect = document.getElementById('saida');
    const valorRetornadoInput = document.getElementById('valor-retornado');
    const form = document.getElementById('retorno-form');

    if (saidaSelect) {
        saidaSelect.addEventListener('change', updateInfoSaida);
    }

    if (valorRetornadoInput) {
        valorRetornadoInput.addEventListener('input', calcularDiferenca);
    }

    if (form) {
        form.addEventListener('submit', handleSubmitRetorno);
    }
}

function updateInfoSaida() {
    const saidaId = document.getElementById('saida').value;
    if (!saidaId) {
        document.getElementById('info-saida').style.display = 'none';
        return;
    }

    const saidas = getSaidasEntrega();
    const entregadores = getEntregadores();
    const saida = saidas.find(s => s.id === saidaId);
    const entregador = saida ? entregadores.find(e => e.id === saida.entregadorId) : null;

    if (saida && entregador) {
        const infoContent = document.getElementById('info-content');
        const valorEsperado = saida.valorEsperadoRetorno;
        const isPixOnly = valorEsperado === 0;

        infoContent.innerHTML = `
            <div style="margin-bottom: 0.5rem;">
                <strong>Entregador:</strong> ${entregador.nome}
            </div>
            <div style="margin-bottom: 0.5rem;">
                <strong>Data/Hora da Saída:</strong> ${formatDate(saida.dataHoraSaida, 'dd/MM/yyyy às HH:mm')}
            </div>
            <div style="margin-bottom: 0.5rem;">
                <strong>Quantidade de Pedidos:</strong> ${saida.pedidosIds.length}
            </div>
            ${!isPixOnly ? `
                <div style="margin-top: 1rem; padding: 1rem; background: white; border-radius: 5px; border: 2px solid #667eea;">
                    <div class="text-large text-bold" style="color: #667eea; margin-bottom: 0.5rem;">
                        Valor que Deveria Voltar: R$ ${valorEsperado.toFixed(2)}
                    </div>
                    <div class="text-muted">
                        (Valor total em dinheiro que saiu com o entregador)
                    </div>
                </div>
            ` : ''}
        `;
        document.getElementById('info-saida').style.display = 'block';

        // Se for só Pix, mostrar mensagem e esconder campo de valor
        const pixOnlyMessage = document.getElementById('pix-only-message');
        const valorRetornadoGroup = document.getElementById('valor-retornado-group');
        const valorRetornadoInput = document.getElementById('valor-retornado');
        const btnRegistrar = document.getElementById('btn-registrar-retorno');

        if (isPixOnly) {
            pixOnlyMessage.style.display = 'block';
            valorRetornadoGroup.style.display = 'none';
            valorRetornadoInput.removeAttribute('required'); // Remover required quando escondido
            btnRegistrar.disabled = false;
            document.getElementById('diferenca-box').style.display = 'none';
        } else {
            pixOnlyMessage.style.display = 'none';
            valorRetornadoGroup.style.display = 'block';
            valorRetornadoInput.setAttribute('required', 'required'); // Adicionar required quando visível
            calcularDiferenca();
        }
    } else {
        document.getElementById('pix-only-message').style.display = 'none';
        const valorRetornadoGroup = document.getElementById('valor-retornado-group');
        const valorRetornadoInput = document.getElementById('valor-retornado');
        if (valorRetornadoGroup) {
            valorRetornadoGroup.style.display = 'block';
        }
        if (valorRetornadoInput) {
            valorRetornadoInput.setAttribute('required', 'required');
        }
    }
}

function calcularDiferenca() {
    const saidaId = document.getElementById('saida').value;
    const valorRetornado = parseFloat(document.getElementById('valor-retornado').value) || 0;
    const btnRegistrar = document.getElementById('btn-registrar-retorno');

    if (!saidaId) {
        btnRegistrar.disabled = true;
        return;
    }

    if (valorRetornado <= 0) {
        btnRegistrar.disabled = true;
        document.getElementById('diferenca-box').style.display = 'none';
        return;
    }

    const saidas = getSaidasEntrega();
    const saida = saidas.find(s => s.id === saidaId);
    if (!saida) return;

    const diferenca = valorRetornado - saida.valorEsperadoRetorno;
    const diferencaBox = document.getElementById('diferenca-box');
    const isOk = diferenca === 0;

    diferencaBox.innerHTML = `
        <div class="${isOk ? 'info-box-success' : 'info-box-danger'}">
            <div class="text-large text-bold" style="margin-bottom: 0.5rem; color: ${isOk ? '#155724' : '#721c24'};">
                Diferença: R$ ${diferenca.toFixed(2)}
            </div>
            <div class="text-bold" style="color: ${isOk ? '#155724' : '#721c24'};">
                Status: ${isOk ? 'OK' : 'Divergência'}
            </div>
            ${!isOk ? `
                <div class="text-muted" style="margin-top: 0.5rem; color: #721c24;">
                    ${diferenca > 0
                        ? `O entregador retornou R$ ${diferenca.toFixed(2)} a mais.`
                        : `Faltam R$ ${Math.abs(diferenca).toFixed(2)}.`}
                </div>
            ` : ''}
        </div>
    `;
    diferencaBox.style.display = 'block';
    btnRegistrar.disabled = false;
}

function handleSubmitRetorno(e) {
    e.preventDefault();

    const saidaId = document.getElementById('saida').value;
    const saidas = getSaidasEntrega();
    const saida = saidas.find(s => s.id === saidaId);

    if (!saidaId || !saida) {
        showError('Selecione uma saída!');
        return;
    }

    // Se for só Pix (valor esperado = 0), registrar automaticamente com valor 0
    let valorRetornado = 0;
    if (saida.valorEsperadoRetorno > 0) {
        valorRetornado = parseFloat(document.getElementById('valor-retornado').value);
        if (isNaN(valorRetornado) || valorRetornado < 0) {
            showError('Digite um valor válido!');
            return;
        }
    }

    registrarRetorno(saidaId, valorRetornado);
    showSuccess('Retorno registrado com sucesso!');
    router.navigate('retorno-entregador');
}

function renderHistoricoRetornos() {
    const saidasEntrega = getSaidasEntrega();
    const entregadores = getEntregadores();
    const saidasComRetorno = saidasEntrega.filter(s => s.dataHoraRetorno);

    if (saidasComRetorno.length === 0) {
        return '';
    }

    return `
        <div style="margin-top: 2rem;">
            <h3 style="margin-bottom: 1rem;">Histórico de Retornos</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Entregador</th>
                            <th>Data Saída</th>
                            <th class="text-right">Esperado</th>
                            <th class="text-right">Retornou</th>
                            <th class="text-right">Diferença</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${saidasComRetorno
                            .sort((a, b) => new Date(b.dataHoraRetorno).getTime() - new Date(a.dataHoraRetorno).getTime())
                            .map(saida => {
                                const entregadorNome = entregadores.find(e => e.id === saida.entregadorId)?.nome || 'N/A';
                                const isOk = saida.diferenca === 0;
                                return `
                                    <tr>
                                        <td>${entregadorNome}</td>
                                        <td>${formatDate(saida.dataHoraSaida)}</td>
                                        <td class="text-right">R$ ${saida.valorEsperadoRetorno.toFixed(2)}</td>
                                        <td class="text-right">R$ ${(saida.valorRetornado || 0).toFixed(2)}</td>
                                        <td class="text-right text-bold" style="color: ${isOk ? '#28a745' : '#dc3545'};">
                                            R$ ${(saida.diferenca || 0).toFixed(2)}
                                        </td>
                                        <td>
                                            <span class="badge ${isOk ? 'badge-success' : 'badge-danger'}">
                                                ${saida.statusRetorno}
                                            </span>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

router.registerPageHandler('retorno-entregador', renderRetornoEntregadorPage);

