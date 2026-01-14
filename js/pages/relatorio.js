// Página de Relatório

function renderRelatorioPage() {
    const pedidos = getPedidos();
    const entregadores = getEntregadores();
    const saidasEntrega = getSaidasEntrega();

    // Filtrar pedidos do dia
    const pedidosHoje = pedidos.filter(p => isToday(p.dataCriacao));

    const totalPedidos = pedidosHoje.length;
    const totalDinheiro = pedidosHoje
        .filter(p => p.formaPagamento === 'Dinheiro')
        .reduce((sum, p) => sum + p.valorTotal, 0);

    // Conferência por entregador
    const conferenciaPorEntregador = entregadores
        .map(entregador => {
            const saidasDoEntregador = saidasEntrega.filter(
                s => s.entregadorId === entregador.id && isToday(s.dataHoraSaida)
            );

            const pedidosDoEntregador = pedidosHoje.filter(
                p => p.entregadorId === entregador.id
            );

            const totalPedidosEntregador = pedidosDoEntregador.length;
            const totalDinheiroEntregador = pedidosDoEntregador
                .filter(p => p.formaPagamento === 'Dinheiro')
                .reduce((sum, p) => sum + p.valorTotal, 0);

            const saidasComRetorno = saidasDoEntregador.filter(s => s.dataHoraRetorno);
            const totalRetornado = saidasComRetorno.reduce((sum, s) => sum + (s.valorRetornado || 0), 0);
            const totalEsperado = saidasComRetorno.reduce((sum, s) => sum + s.valorEsperadoRetorno, 0);
            const diferencaTotal = totalRetornado - totalEsperado;

            return {
                entregador: entregador.nome,
                totalPedidos: totalPedidosEntregador,
                totalDinheiro: totalDinheiroEntregador,
                totalRetornado,
                totalEsperado,
                diferencaTotal,
                saidasComRetorno: saidasComRetorno.length,
                saidasPendentes: saidasDoEntregador.filter(s => !s.dataHoraRetorno).length,
            };
        })
        .filter(c => c.totalPedidos > 0 || c.saidasComRetorno > 0 || c.saidasPendentes > 0);

    const hoje = new Date();
    const dataFormatada = `${String(hoje.getDate()).padStart(2, '0')} de ${['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][hoje.getMonth()]} de ${hoje.getFullYear()}`;

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <h2>Relatório do Dia</h2>
        <div class="text-muted" style="margin-bottom: 1rem;">
            Data: ${dataFormatada}
        </div>

        <div class="card">
            <h3 style="margin-bottom: 1.5rem;">Resumo Geral</h3>
            <div class="grid grid-2">
                <div style="padding: 1.5rem; background: #e7f3ff; border-radius: 8px; border: 2px solid #667eea;">
                    <div class="text-muted" style="margin-bottom: 0.5rem; font-size: 0.875rem;">
                        Total de Pedidos
                    </div>
                    <div class="text-xl text-bold" style="color: #667eea;">
                        ${totalPedidos}
                    </div>
                </div>
                <div style="padding: 1.5rem; background: #d4edda; border-radius: 8px; border: 2px solid #28a745;">
                    <div class="text-muted" style="margin-bottom: 0.5rem; font-size: 0.875rem;">
                        Total em Dinheiro
                    </div>
                    <div class="text-xl text-bold" style="color: #28a745;">
                        R$ ${totalDinheiro.toFixed(2)}
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <h3 style="margin-bottom: 1.5rem;">Conferência por Entregador</h3>
            ${conferenciaPorEntregador.length === 0 ? `
                <p class="text-muted">Nenhuma atividade registrada hoje.</p>
            ` : `
                <div style="display: grid; gap: 1.5rem;">
                    ${conferenciaPorEntregador.map((conf, index) => `
                        <div style="padding: 1.5rem; background: #f8f9fa; border-radius: 8px; border: 1px solid #dee2e6;">
                            <h4 style="margin-bottom: 1rem; color: #667eea;">${conf.entregador}</h4>
                            <div class="grid grid-3">
                                <div>
                                    <div class="text-muted" style="font-size: 0.875rem;">Pedidos</div>
                                    <div class="text-large text-bold">${conf.totalPedidos}</div>
                                </div>
                                <div>
                                    <div class="text-muted" style="font-size: 0.875rem;">Total em Dinheiro</div>
                                    <div class="text-large text-bold">R$ ${conf.totalDinheiro.toFixed(2)}</div>
                                </div>
                                ${conf.saidasComRetorno > 0 ? `
                                    <div>
                                        <div class="text-muted" style="font-size: 0.875rem;">Esperado Retornar</div>
                                        <div class="text-large text-bold">R$ ${conf.totalEsperado.toFixed(2)}</div>
                                    </div>
                                    <div>
                                        <div class="text-muted" style="font-size: 0.875rem;">Retornou</div>
                                        <div class="text-large text-bold">R$ ${conf.totalRetornado.toFixed(2)}</div>
                                    </div>
                                    <div>
                                        <div class="text-muted" style="font-size: 0.875rem;">Diferença</div>
                                        <div class="text-large text-bold" style="color: ${conf.diferencaTotal === 0 ? '#28a745' : '#dc3545'};">
                                            R$ ${conf.diferencaTotal.toFixed(2)}
                                        </div>
                                    </div>
                                ` : ''}
                                ${conf.saidasPendentes > 0 ? `
                                    <div>
                                        <div class="text-muted" style="font-size: 0.875rem;">Saídas Pendentes</div>
                                        <div class="text-large text-bold" style="color: #ff9800;">
                                            ${conf.saidasPendentes}
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}
        </div>

        <div class="card">
            <h3 style="margin-bottom: 1rem;">Pedidos do Dia</h3>
            ${pedidosHoje.length === 0 ? `
                <p class="text-muted">Nenhum pedido registrado hoje.</p>
            ` : `
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Tipo</th>
                                <th>Qtd</th>
                                <th class="text-right">Valor</th>
                                <th>Pagamento</th>
                                <th>Entregador</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${pedidosHoje
                                .sort((a, b) => new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime())
                                .map(pedido => {
                                    const entregadorNome = pedido.entregadorId
                                        ? entregadores.find(e => e.id === pedido.entregadorId)?.nome || 'N/A'
                                        : '-';
                                    const status = pedido.statusEntrega || 'Pendente';
                                    const badgeClass = status === 'Entregue' ? 'badge-success' :
                                                      status === 'Em entrega' ? 'badge-warning' :
                                                      'badge-secondary';
                                    return `
                                        <tr>
                                            <td>${pedido.nomeCliente}</td>
                                            <td>${pedido.tipoMarmita}</td>
                                            <td>${pedido.quantidade}</td>
                                            <td class="text-right">R$ ${pedido.valorTotal.toFixed(2)}</td>
                                            <td>${pedido.formaPagamento}</td>
                                            <td>${entregadorNome}</td>
                                            <td>
                                                <span class="badge ${badgeClass}">${status}</span>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                        </tbody>
                    </table>
                </div>
            `}
        </div>
    `;
}

router.registerPageHandler('relatorio', renderRelatorioPage);


