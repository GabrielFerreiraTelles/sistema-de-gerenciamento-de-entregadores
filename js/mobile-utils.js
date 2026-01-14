// Utilitários para mobile

function convertTableToCards(tableElement) {
    if (!tableElement) return;
    
    const table = tableElement.querySelector('table');
    if (!table) return;

    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    if (!thead || !tbody) return;

    // Obter headers
    const headers = Array.from(thead.querySelectorAll('th')).map(th => th.textContent.trim());

    // Criar container de cards
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'table-card';
    cardsContainer.id = tableElement.id ? tableElement.id + '-cards' : 'table-cards-' + Date.now();

    // Criar cards para cada linha
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
        const card = document.createElement('div');
        card.className = 'table-card-item';

        const cells = Array.from(row.querySelectorAll('td'));
        cells.forEach((cell, index) => {
            if (headers[index]) {
                const cardRow = document.createElement('div');
                cardRow.className = 'table-card-row';

                const label = document.createElement('div');
                label.className = 'table-card-label';
                label.textContent = headers[index] + ':';

                const value = document.createElement('div');
                value.className = 'table-card-value';
                value.innerHTML = cell.innerHTML;

                cardRow.appendChild(label);
                cardRow.appendChild(value);
                card.appendChild(cardRow);
            }
        });

        cardsContainer.appendChild(card);
    });

    // Adicionar cards ao container da tabela
    tableElement.appendChild(cardsContainer);
}

function initMobileTables() {
    // Converter todas as tabelas em cards
    const tableContainers = document.querySelectorAll('.table-container');
    tableContainers.forEach(container => {
        // Verificar se já foi convertido
        if (container.querySelector('.table-card')) {
            return;
        }
        convertTableToCards(container);
    });
}

// Executar quando o DOM estiver pronto e após mudanças
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileTables);
} else {
    initMobileTables();
}

// Observar mudanças no DOM (para quando páginas são renderizadas dinamicamente)
const observer = new MutationObserver(() => {
    setTimeout(initMobileTables, 100);
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

window.initMobileTables = initMobileTables;
window.convertTableToCards = convertTableToCards;

