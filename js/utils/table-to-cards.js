// Função utilitária para converter tabelas em cards no mobile

function convertTablesToCards() {
    const tables = document.querySelectorAll('.table-container table');
    
    tables.forEach(table => {
        const container = table.closest('.table-container');
        if (!container) return;
        
        // Verificar se já existe a versão card
        if (container.querySelector('.table-card')) return;
        
        const thead = table.querySelector('thead');
        const tbody = table.querySelector('tbody');
        if (!thead || !tbody) return;
        
        // Obter cabeçalhos
        const headers = Array.from(thead.querySelectorAll('th')).map(th => {
            const className = th.className || '';
            const isRight = className.includes('text-right');
            return {
                text: th.textContent.trim(),
                align: isRight ? 'right' : 'left'
            };
        });
        
        // Criar container de cards
        const cardsContainer = document.createElement('div');
        cardsContainer.className = 'table-card';
        
        // Converter cada linha em um card
        const rows = tbody.querySelectorAll('tr');
        rows.forEach((row, index) => {
            const card = document.createElement('div');
            card.className = 'table-card-item';
            
            const cells = Array.from(row.querySelectorAll('td'));
            let cardHTML = '';
            
            cells.forEach((cell, cellIndex) => {
                if (headers[cellIndex]) {
                    const header = headers[cellIndex];
                    // Usar innerHTML para preservar formatação, mas limpar espaços
                    const cellContent = cell.innerHTML.trim();
                    const cellClasses = cell.className || '';
                    const isBold = cellClasses.includes('text-bold');
                    const cellStyle = cell.getAttribute('style') || '';
                    
                    cardHTML += `
                        <div class="table-card-row">
                            <span class="table-card-label">${header.text}</span>
                            <span class="table-card-value" style="text-align: ${header.align}; ${cellStyle} ${isBold ? 'font-weight: bold;' : ''}">${cellContent}</span>
                        </div>
                    `;
                }
            });
            
            card.innerHTML = cardHTML;
            cardsContainer.appendChild(card);
        });
        
        // Adicionar cards após a tabela
        container.appendChild(cardsContainer);
    });
}

// Executar quando o DOM estiver pronto e após cada renderização de página
function initTableToCards() {
    // Aguardar um pouco para garantir que o DOM foi atualizado
    setTimeout(() => {
        convertTablesToCards();
    }, 100);
}

// Exportar para uso global
window.convertTablesToCards = convertTablesToCards;
window.initTableToCards = initTableToCards;

