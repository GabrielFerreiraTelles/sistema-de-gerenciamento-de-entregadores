// Sistema de notificações (toasts)

function showNotification(message, type = 'info', duration = 3000) {
    // Criar container se não existir
    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.className = 'notification-container';
        document.body.appendChild(container);
    }

    // Criar notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Ícone baseado no tipo (usando símbolos Unicode mais bonitos)
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };

    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-message">${message}</span>
        </div>
        <button class="notification-close">×</button>
    `;

    // Função para remover notificação com animação
    const removeNotification = () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    };

    // Adicionar evento ao botão de fechar
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', removeNotification);

    container.appendChild(notification);

    // Animação de entrada
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Remover após duração
    if (duration > 0) {
        setTimeout(removeNotification, duration);
    }

    return notification;
}

// Funções auxiliares
function showSuccess(message, duration = 3000) {
    return showNotification(message, 'success', duration);
}

function showError(message, duration = 4000) {
    return showNotification(message, 'error', duration);
}

function showInfo(message, duration = 3000) {
    return showNotification(message, 'info', duration);
}

function showWarning(message, duration = 3500) {
    return showNotification(message, 'warning', duration);
}

// Exportar para uso global
window.showNotification = showNotification;
window.showSuccess = showSuccess;
window.showError = showError;
window.showInfo = showInfo;
window.showWarning = showWarning;

