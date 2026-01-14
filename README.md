# Sistema de Controle de Pedidos - Marmita

Sistema para controle de pedidos de marmita que saem para entrega, com gestão de entregadores, controle financeiro e relatórios.

**Desenvolvido com HTML, CSS e JavaScript puro (sem frameworks).**

## Funcionalidades

### 1. Cadastro de Pedido
- Tipo de marmita (Pequena, Média, Grande, Comida separada)
- Quantidade
- Valor total
- Forma de pagamento (Dinheiro, Pix)
- Dados do cliente (nome, endereço, telefone opcional)

### 2. Saída para Entrega
- Seleção de entregador
- Seleção de múltiplos pedidos
- Registro automático de data/hora da saída
- Cálculo automático do valor total em dinheiro

### 3. Controle por Entregador
- Visualização de pedidos em entrega
- Valor total sob responsabilidade
- Status da entrega (Em entrega, Entregue)
- Entregadores veem apenas seus próprios pedidos

### 4. Retorno do Entregador
- Registro do valor retornado
- Cálculo automático da diferença
- Status: OK ou Divergência
- Histórico de retornos

### 5. Relatório Simples
- Total de pedidos do dia
- Total em dinheiro do dia
- Conferência por entregador
- Lista completa de pedidos do dia

### 6. Gerenciamento de Entregadores
- Cadastro de entregadores
- Lista de entregadores cadastrados

## Perfis de Acesso

### Administrador
- Acesso completo a todas as funcionalidades
- Cadastra pedidos
- Registra saída e retorno
- Visualiza relatórios
- Gerencia entregadores

### Entregador
- Visualiza apenas seus próprios pedidos
- Acesso limitado ao controle de seus pedidos

## Tecnologias

- **HTML5** - Estrutura
- **CSS3** - Estilização (sem frameworks)
- **JavaScript (ES6+)** - Lógica e interatividade (sem frameworks)
- **LocalStorage** - Persistência de dados

## Como Usar

### Instalação

Não é necessária instalação! Basta abrir o arquivo `index.html` em um navegador moderno.

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` no navegador
3. Pronto! O sistema está funcionando

### Primeiro Acesso

1. Faça login como **Administrador**
2. Cadastre os entregadores em "Gerenciar Entregadores"
3. Comece a cadastrar pedidos

### Fluxo de Trabalho

1. **Cadastrar Pedido**: Administrador cadastra os pedidos recebidos
2. **Saída para Entrega**: Administrador seleciona entregador e pedidos para saída
3. **Controle**: Entregador visualiza seus pedidos em entrega
4. **Retorno**: Administrador registra o retorno do entregador com o valor recebido
5. **Relatório**: Administrador visualiza relatórios do dia

### Login como Entregador

1. O entregador deve estar cadastrado no sistema
2. Faça login selecionando o perfil "Entregador"
3. Digite o nome exatamente como foi cadastrado
4. O sistema mostrará apenas os pedidos atribuídos a esse entregador

## Estrutura do Projeto

```
marmita/
├── index.html              # Arquivo HTML principal
├── styles.css              # Estilos CSS
├── js/
│   ├── main.js             # Inicialização da aplicação
│   ├── app.js              # Componente principal e renderização
│   ├── router.js           # Sistema de roteamento
│   ├── storage.js          # Gerenciamento de LocalStorage
│   └── pages/              # Páginas da aplicação
│       ├── login.js
│       ├── cadastro-pedido.js
│       ├── saida-entrega.js
│       ├── controle-entregador.js
│       ├── retorno-entregador.js
│       ├── relatorio.js
│       └── gerenciar-entregadores.js
└── README.md
```

## Persistência de Dados

Os dados são armazenados no **LocalStorage** do navegador. Isso significa que:

- ✅ Os dados persistem entre sessões
- ✅ Não é necessário servidor ou banco de dados
- ⚠️ Os dados são específicos do navegador/dispositivo
- ⚠️ Para limpar os dados, limpe o LocalStorage do navegador

### Chaves do LocalStorage

- `marmita_pedidos` - Lista de pedidos
- `marmita_entregadores` - Lista de entregadores
- `marmita_saidas` - Lista de saídas para entrega
- `marmita_usuario` - Usuário logado

## Navegadores Suportados

- Chrome (recomendado)
- Firefox
- Edge
- Safari
- Qualquer navegador moderno com suporte a ES6+

## Observações

- O sistema não possui backend, todos os dados são armazenados localmente
- Para uso em múltiplos dispositivos, considere implementar um backend
- Faça backup regular dos dados do LocalStorage se necessário
- O sistema funciona completamente offline após o primeiro carregamento

## Desenvolvimento

Para modificar o sistema:

1. Edite os arquivos HTML, CSS ou JS conforme necessário
2. Recarregue a página no navegador
3. Não é necessário compilação ou build

## Licença

Este projeto é de código aberto e está disponível para uso livre.
