// Gerenciamento de armazenamento LocalStorage

const STORAGE_KEYS = {
    PEDIDOS: 'marmita_pedidos',
    ENTREGADORES: 'marmita_entregadores',
    SAIDAS: 'marmita_saidas',
    USUARIO: 'marmita_usuario',
};

// Funções para Pedidos
function getPedidos() {
    const stored = localStorage.getItem(STORAGE_KEYS.PEDIDOS);
    return stored ? JSON.parse(stored) : [];
}

function savePedidos(pedidos) {
    localStorage.setItem(STORAGE_KEYS.PEDIDOS, JSON.stringify(pedidos));
}

function addPedido(pedido) {
    const pedidos = getPedidos();
    const novoPedido = {
        ...pedido,
        id: Date.now().toString(),
        dataCriacao: new Date().toISOString(),
    };
    pedidos.push(novoPedido);
    savePedidos(pedidos);
    return novoPedido;
}

function updatePedido(id, atualizacao) {
    const pedidos = getPedidos();
    const index = pedidos.findIndex(p => p.id === id);
    if (index !== -1) {
        pedidos[index] = { ...pedidos[index], ...atualizacao };
        savePedidos(pedidos);
    }
}

// Funções para Entregadores
function getEntregadores() {
    const stored = localStorage.getItem(STORAGE_KEYS.ENTREGADORES);
    return stored ? JSON.parse(stored) : [];
}

function saveEntregadores(entregadores) {
    localStorage.setItem(STORAGE_KEYS.ENTREGADORES, JSON.stringify(entregadores));
}

function addEntregador(entregador) {
    const entregadores = getEntregadores();
    const novoEntregador = {
        ...entregador,
        id: Date.now().toString(),
    };
    entregadores.push(novoEntregador);
    saveEntregadores(entregadores);
    return novoEntregador;
}

// Funções para Saídas de Entrega
function getSaidasEntrega() {
    const stored = localStorage.getItem(STORAGE_KEYS.SAIDAS);
    return stored ? JSON.parse(stored) : [];
}

function saveSaidasEntrega(saidas) {
    localStorage.setItem(STORAGE_KEYS.SAIDAS, JSON.stringify(saidas));
}

function addSaidaEntrega(saida) {
    const saidas = getSaidasEntrega();
    const novaSaida = {
        ...saida,
        id: Date.now().toString(),
    };
    saidas.push(novaSaida);
    saveSaidasEntrega(saidas);
    
    // Atualizar pedidos com status e entregador
    saida.pedidosIds.forEach(pedidoId => {
        updatePedido(pedidoId, {
            statusEntrega: 'Em entrega',
            entregadorId: saida.entregadorId,
            saidaEntregaId: novaSaida.id,
        });
    });
    
    return novaSaida;
}

function updateSaidaEntrega(id, atualizacao) {
    const saidas = getSaidasEntrega();
    const index = saidas.findIndex(s => s.id === id);
    if (index !== -1) {
        saidas[index] = { ...saidas[index], ...atualizacao };
        saveSaidasEntrega(saidas);
    }
}

function registrarRetorno(saidaId, valorRetornado) {
    const saidas = getSaidasEntrega();
    const saida = saidas.find(s => s.id === saidaId);
    if (!saida) return;

    const diferenca = valorRetornado - saida.valorEsperadoRetorno;
    const atualizacao = {
        valorRetornado,
        diferenca,
        statusRetorno: diferenca === 0 ? 'OK' : 'Divergência',
        dataHoraRetorno: new Date().toISOString(),
    };

    updateSaidaEntrega(saidaId, atualizacao);

    // Atualizar status dos pedidos para "Entregue"
    saida.pedidosIds.forEach(pedidoId => {
        updatePedido(pedidoId, {
            statusEntrega: 'Entregue',
        });
    });
}

// Funções para Usuário
function getUsuario() {
    const stored = localStorage.getItem(STORAGE_KEYS.USUARIO);
    return stored ? JSON.parse(stored) : null;
}

function saveUsuario(usuario) {
    if (usuario) {
        localStorage.setItem(STORAGE_KEYS.USUARIO, JSON.stringify(usuario));
    } else {
        localStorage.removeItem(STORAGE_KEYS.USUARIO);
    }
}

function logout() {
    saveUsuario(null);
}


