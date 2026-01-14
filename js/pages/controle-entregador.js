// Página de Controle por Entregador

function renderControleEntregadorPage() {
    const usuario = getUsuario();
    const pedidos = getPedidos();
    const entregadores = getEntregadores();
    const saidasEntrega = getSaidasEntrega();

    // Filtrar pedidos
    const pedidosFiltrados = usuario.perfil === 'Entregador' && usuario.entregadorId
        ? pedidos.filter(p => p.entregadorId === usuario.entregadorId && p.statusEntrega === 'Em entrega')
        : pedidos.filter(p => p.statusEntrega === 'Em entrega');

    if (pedidosFiltrados.length === 0) {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <h2>${usuario.perfil === 'Entregador' ? 'Meus Pedidos' : 'Controle por Entregador'}</h2>
            <div class="card">
                <div class="empty-state">
                    <p>Nenhum pedido em entrega no momento.</p>
                </div>
            </div>
        `;
        return;
    }

    // Agrupar por entregador
    const pedidosPorEntregador = {};
    pedidosFiltrados.forEach(pedido => {
        const entregadorId = pedido.entregadorId || 'sem-entregador';
        if (!pedidosPorEntregador[entregadorId]) {
            pedidosPorEntregador[entregadorId] = [];
        }
        pedidosPorEntregador[entregadorId].push(pedido);
    });

    const isEntregador = usuario.perfil === 'Entregador';

    function getEntregadorNome(entregadorId) {
        if (!entregadorId) return 'N/A';
        return entregadores.find(e => e.id === entregadorId)?.nome || 'N/A';
    }

    function getValorTotalPorEntregador(entregadorId) {
        return pedidos
            .filter(p => p.entregadorId === entregadorId && p.statusEntrega === 'Em entrega' && p.formaPagamento === 'Dinheiro')
            .reduce((sum, p) => sum + p.valorTotal, 0);
    }

    function getGoogleMapsLink(endereco) {
        const encodedAddress = encodeURIComponent(endereco);
        return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    }

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>${usuario.perfil === 'Entregador' ? 'Meus Pedidos' : 'Controle por Entregador'}</h2>
        ${Object.entries(pedidosPorEntregador).map(([entregadorId, pedidosGrupo]) => {
            const entregadorNome = getEntregadorNome(entregadorId);
            const valorTotal = getValorTotalPorEntregador(entregadorId);
            const saida = saidasEntrega.find(s => s.entregadorId === entregadorId && !s.dataHoraRetorno);

            return `
                <div class="card">
                    <div class="card-header">
                        <h3>${entregadorNome}</h3>
                        <div>
                            <div class="text-muted">
                                Status: <strong style="color: #ff9800;">Em entrega</strong>
                            </div>
                            ${saida ? `
                                <div class="text-muted" style="margin-top: 0.25rem;">
                                    Saída: ${formatDate(saida.dataHoraSaida, 'dd/MM/yyyy às HH:mm')}
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <div class="info-box" style="margin-bottom: 1rem;">
                        <div class="text-large text-bold">
                            Valor Total sob Responsabilidade: R$ ${valorTotal.toFixed(2)}
                        </div>
                        ${saida ? `
                            <div class="text-muted" style="margin-top: 0.5rem;">
                                Valor em Dinheiro: R$ ${saida.valorTotalDinheiro.toFixed(2)}
                            </div>
                        ` : ''}
                    </div>

                    <div>
                        <h4 style="margin-bottom: 0.75rem;">Pedidos:</h4>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Cliente</th>
                                        <th>Tipo</th>
                                        <th>Qtd</th>
                                        <th class="text-right">Valor</th>
                                        <th>Pagamento</th>
                                        <th>Endereço</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${pedidosGrupo.map(pedido => `
                                        <tr>
                                            <td>${pedido.nomeCliente}</td>
                                            <td>${pedido.tipoMarmita}</td>
                                            <td>${pedido.quantidade}</td>
                                            <td class="text-right">R$ ${pedido.valorTotal.toFixed(2)}</td>
                                            <td>${pedido.formaPagamento}</td>
                                            <td style="font-size: 0.875rem;">
                                                <div>${pedido.endereco}</div>
                                                ${isEntregador ? `
                                                    <a href="${getGoogleMapsLink(pedido.endereco)}" 
                                                       target="_blank" 
                                                       rel="noopener noreferrer"
                                                       class="maps-link"
                                                       style="color: #667eea; text-decoration: none; font-weight: 600; margin-top: 0.5rem; display: inline-block; padding: 0.5rem 0.75rem; border: 2px solid #667eea; border-radius: 6px; background: #e7f3ff; transition: all 0.2s; touch-action: manipulation; min-height: 40px; font-size: 0.875rem;"
                                                       onmouseover="if(window.innerWidth > 768) { this.style.background='#667eea'; this.style.color='white'; }"
                                                       onmouseout="if(window.innerWidth > 768) { this.style.background='#e7f3ff'; this.style.color='#667eea'; }"
                                                       ontouchstart="this.style.background='#667eea'; this.style.color='white';"
                                                       ontouchend="setTimeout(() => { this.style.background='#e7f3ff'; this.style.color='#667eea'; }, 150);">
                                                        Abrir no Google Maps
                                                    </a>
                                                ` : ''}
                                            </td>
                                            <td>
                                                <span class="badge badge-warning">${pedido.statusEntrega}</span>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }).join('')}
    `;
}

router.registerPageHandler('controle-entregador', renderControleEntregadorPage);

