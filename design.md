# RL EXPRESS - Design de Interface Mobile

## Visão Geral

O RL EXPRESS é uma plataforma logística profissional com dois painéis principais: **Painel ADM** (gerenciamento central) e **Painel Motoboy** (execução de entregas). O design segue a filosofia iOS com foco em usabilidade, navegação clara e feedback visual imediato.

**Orientação:** Portrait (9:16) | **Modo:** One-handed usage | **Padrão:** Apple Human Interface Guidelines (HIG)

---

## Paleta de Cores RL EXPRESS

| Elemento | Cor | Uso |
|----------|-----|-----|
| **Fundo Principal** | #000000 (Preto) | Toda a interface base |
| **Elementos Primários** | #FF0000 (Vermelho) | Botões, destaques, ícones ativos |
| **Texto Principal** | #FFFFFF (Branco) | Todos os textos |
| **Texto Secundário** | #CCCCCC (Cinza claro) | Subtítulos, informações secundárias |
| **Superfícies** | #1A1A1A (Preto escuro) | Cards, containers, superfícies elevadas |
| **Bordas** | #333333 (Cinza escuro) | Divisores, bordas de elementos |
| **Sucesso** | #00CC00 (Verde) | Status entregue, confirmações |
| **Aviso** | #FFA500 (Laranja) | Status pendente, atenção |
| **Erro** | #FF3333 (Vermelho claro) | Status cancelado, erros |

---

## Lista de Telas

### **Autenticação**
1. **Login Screen** — Entrada de telefone/email e senha
2. **Tipo de Usuário** — Seleção entre ADM ou Motoboy

### **Painel ADM**
3. **Dashboard ADM** — Visão geral de pedidos, motoboys ativos, estatísticas
4. **Lista de Pedidos** — Todos os pedidos com filtros (pendente, entregue, cancelado)
5. **Criar Pedido** — Formulário para cadastrar novo pedido
6. **Múltiplas Entregas** — Importar/criar várias entregas em lote
7. **Detalhes do Pedido** — Visualizar informações completas e histórico
8. **Mapa de Motoboys** — Visualização em tempo real da localização dos motoboys
9. **Roteirização** — Otimizar rota e visualizar ordem de entregas
10. **Relatórios** — Gráficos e estatísticas de desempenho
11. **Compartilhamento de Comprovantes** — Enviar via WhatsApp ou PDF
12. **Configurações ADM** — Preferências do painel administrativo

### **Painel Motoboy**
13. **Dashboard Motoboy** — Pedidos do dia, rota atual, progresso
14. **Meus Pedidos** — Lista de entregas atribuídas
15. **Detalhes da Entrega** — Informações do endereço, cliente, instruções
16. **Navegação por Rota** — Mapa com próxima parada e direções
17. **Registrar Comprovante** — Capturar foto, nome de quem recebeu, parentesco
18. **Histórico de Entregas** — Todas as entregas realizadas
19. **Configurações Motoboy** — Tema, tamanho de fonte, logout, preferências de navegação

---

## Fluxos Principais de Usuário

### **Fluxo ADM: Criar e Roteirizar Pedido**
```
Dashboard ADM 
  → [Botão "Novo Pedido"]
  → Criar Pedido (endereço, cliente, observações)
  → [Salvar]
  → Lista de Pedidos (pedido aparece como "Pendente")
  → [Selecionar Pedido]
  → Detalhes do Pedido
  → [Botão "Otimizar Rota"]
  → Roteirização (sistema calcula melhor trajeto)
  → [Atribuir ao Motoboy]
  → Notificação enviada ao Motoboy
```

### **Fluxo Motoboy: Executar Entrega**
```
Dashboard Motoboy (Pedidos do dia)
  → [Iniciar Rota]
  → Navegação por Rota (mapa com próxima parada)
  → [Chegar no Local]
  → Detalhes da Entrega (confirmar endereço)
  → [Registrar Comprovante]
  → Capturar Foto + Nome + Parentesco
  → [Confirmar Entrega]
  → Status muda para "Entregue"
  → Próxima entrega na rota
  → [Finalizar Rota]
  → Histórico atualizado
```

### **Fluxo ADM: Monitorar e Compartilhar**
```
Dashboard ADM
  → [Mapa de Motoboys]
  → Visualizar localização em tempo real
  → [Selecionar Motoboy]
  → Ver rota e progresso
  → [Pedido Entregue]
  → [Compartilhar Comprovante]
  → Enviar via WhatsApp ou PDF
```

---

## Conteúdo e Funcionalidade por Tela

### **1. Login Screen**
- **Conteúdo:** Logo RL EXPRESS, campo de telefone/email, campo de senha, botão "Entrar"
- **Funcionalidade:** Validar credenciais, armazenar token de autenticação
- **Feedback:** Loading spinner durante autenticação, mensagem de erro se falhar

### **2. Dashboard ADM**
- **Conteúdo:** 
  - Cards de estatísticas (total de pedidos, entregues hoje, em rota)
  - Motoboys ativos (lista com status)
  - Últimos pedidos (resumo rápido)
  - Botão flutuante "Novo Pedido"
- **Funcionalidade:** Exibir resumo operacional, acesso rápido às funções principais
- **Navegação:** Tab bar com Dashboard, Pedidos, Mapa, Relatórios, Configurações

### **3. Lista de Pedidos (ADM)**
- **Conteúdo:** 
  - Filtros (Pendente, Em Rota, Entregue, Cancelado)
  - Cards de pedido (ID, cliente, status, motoboy, data)
  - Pull-to-refresh
- **Funcionalidade:** Listar todos os pedidos com filtros, atualizar em tempo real
- **Ação:** Tap em pedido abre detalhes

### **4. Criar Pedido**
- **Conteúdo:**
  - Campo: Nome do cliente
  - Campo: Telefone
  - Campo: Endereço completo
  - Campo: Bairro
  - Campo: CEP
  - Campo: Observações
  - Botão: "Salvar Pedido"
- **Funcionalidade:** Validar endereço, salvar no banco, atribuir ID único
- **Feedback:** Confirmação após salvar

### **5. Mapa de Motoboys (ADM)**
- **Conteúdo:**
  - Mapa interativo com marcadores de motoboys
  - Legenda de status (em rota, parado, offline)
  - Nome e ID do motoboy ao tocar marcador
- **Funcionalidade:** Rastreamento em tempo real via GPS
- **Atualização:** A cada 10 segundos

### **6. Dashboard Motoboy**
- **Conteúdo:**
  - Próxima entrega (destaque com endereço)
  - Progresso da rota (X de Y entregas)
  - Botão "Iniciar Rota"
  - Histórico do dia (últimas entregas)
- **Funcionalidade:** Exibir pedidos atribuídos, iniciar navegação
- **Navegação:** Tab bar com Dashboard, Meus Pedidos, Histórico, Configurações

### **7. Navegação por Rota (Motoboy)**
- **Conteúdo:**
  - Mapa com rota traçada
  - Próxima parada destacada
  - Distância e tempo estimado
  - Botão "Chegar no Local"
  - Botão "Chamar Cliente" (WhatsApp)
- **Funcionalidade:** Guiar motoboy até o local, integração com Google Maps
- **Atualização:** GPS em tempo real

### **8. Registrar Comprovante (Motoboy)**
- **Conteúdo:**
  - Câmera para capturar foto
  - Campo: Nome de quem recebeu
  - Campo: Documento ou telefone
  - Dropdown: Grau de parentesco
  - Botão: "Confirmar Entrega"
- **Funcionalidade:** Capturar prova de entrega, armazenar comprovante
- **Armazenamento:** Foto enviada para S3, metadados no banco

### **9. Histórico de Entregas**
- **Conteúdo:**
  - Lista de entregas do dia/semana/mês
  - Cards com: cliente, endereço, hora, status, foto do comprovante
- **Funcionalidade:** Visualizar histórico completo, acessar comprovantes
- **Ação:** Tap em entrega abre detalhes + foto

### **10. Configurações (Ambos os Painéis)**
- **Conteúdo:**
  - Toggle: Tema claro/escuro
  - Slider: Tamanho da fonte
  - Dropdown: Navegação (Google Maps ou Waze)
  - Botão: Logout
- **Funcionalidade:** Personalizar experiência do usuário
- **Armazenamento:** AsyncStorage local

### **11. Relatórios (ADM)**
- **Conteúdo:**
  - Gráfico de entregas por dia
  - Gráfico de performance por motoboy
  - Tabela de KPIs (tempo médio, distância, taxa de sucesso)
- **Funcionalidade:** Análise de dados operacionais
- **Atualização:** Diária

---

## Padrões de Interação

### **Botões Primários**
- **Cor:** Vermelho (#FF0000)
- **Feedback:** Scale 0.97 + haptic light
- **Exemplo:** "Novo Pedido", "Iniciar Rota", "Confirmar Entrega"

### **Botões Secundários**
- **Cor:** Cinza (#333333)
- **Feedback:** Opacity 0.7
- **Exemplo:** "Cancelar", "Voltar"

### **Cards e Listas**
- **Fundo:** #1A1A1A
- **Borda:** #333333
- **Feedback ao tocar:** Opacity 0.7
- **Exemplo:** Cards de pedido, motoboys, entregas

### **Status Visual**
- **Pendente:** Laranja (#FFA500)
- **Em Rota:** Amarelo (#FFFF00)
- **Entregue:** Verde (#00CC00)
- **Cancelado:** Vermelho claro (#FF3333)

### **Notificações**
- **Tipo:** Toast (bottom) ou banner (top)
- **Duração:** 3-4 segundos
- **Exemplo:** "Pedido criado com sucesso", "Entrega confirmada"

---

## Considerações de Usabilidade

1. **One-Handed Usage:** Botões principais posicionados na metade inferior da tela
2. **Feedback Imediato:** Toda ação recebe feedback visual (loading, sucesso, erro)
3. **Navegação Clara:** Tab bar sempre visível, breadcrumbs em telas profundas
4. **Acessibilidade:** Contraste alto (preto + branco + vermelho), textos legíveis
5. **Performance:** Listas usam FlatList, imagens são otimizadas, GPS atualiza a cada 10s
6. **Segurança:** GPS obrigatório durante rota, bloqueio de modo avião, histórico de movimentação

---

## Próximas Etapas

1. Implementar autenticação e navegação base
2. Desenvolver Painel ADM (pedidos, mapa, relatórios)
3. Desenvolver Painel Motoboy (rotas, comprovantes, histórico)
4. Aplicar identidade visual (preto, vermelho, branco)
5. Integração com backend e serviços externos
6. Testes end-to-end
