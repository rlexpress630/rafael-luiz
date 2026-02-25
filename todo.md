# RL EXPRESS - Project TODO

## Phase 1: Autenticação e Navegação Base
- [x] Implementar tela de login (telefone/email + senha)
- [x] Implementar seleção de tipo de usuário (ADM ou Motoboy)
- [x] Configurar autenticação com backend (tokens JWT)
- [x] Implementar navegação com tab bar para ADM
- [x] Implementar navegação com tab bar para Motoboy
- [x] Armazenar token de autenticação seguramente (SecureStore)
- [x] Implementar logout

## Phase 2: Painel ADM - Gerenciamento de Pedidos
- [x] Criar tela Dashboard ADM (estatísticas, motoboys ativos, últimos pedidos)
- [x] Implementar lista de pedidos com filtros (Pendente, Em Rota, Entregue, Cancelado)
- [x] Criar formulário para novo pedido (cliente, endereço, observações)
- [ ] Implementar validação de endereço e CEP
- [x] Criar tela de detalhes do pedido
- [ ] Implementar múltiplas entregas (importar/criar em lote)
- [ ] Pull-to-refresh na lista de pedidos
- [x] Integração com banco de dados para CRUD de pedidos (usando Context + Mock data)

## Phase 3: Painel ADM - Rastreamento e Roteirização
- [ ] Implementar mapa de motoboys com rastreamento em tempo real (Google Maps)
- [ ] Exibir marcadores de motoboys no mapa com status
- [ ] Implementar tela de roteirização (otimizar rota)
- [ ] Calcular melhor trajeto usando Google Maps API
- [ ] Atribuir rota ao motoboy
- [ ] Enviar notificação ao motoboy quando rota é atribuída
- [ ] Atualizar localização do motoboy a cada 10 segundos

## Phase 4: Painel ADM - Relatórios e Compartilhamento
- [ ] Criar tela de relatórios com gráficos
- [ ] Implementar gráfico de entregas por dia
- [ ] Implementar gráfico de performance por motoboy
- [ ] Exibir KPIs (tempo médio, distância, taxa de sucesso)
- [ ] Implementar compartilhamento de comprovantes via WhatsApp
- [ ] Implementar geração de PDF com comprovante
- [ ] Implementar configurações do painel ADM

## Phase 5: Painel Motoboy - Dashboard e Pedidos
- [x] Criar tela Dashboard Motoboy (próxima entrega, progresso da rota)
- [x] Implementar lista de meus pedidos
- [x] Criar tela de detalhes da entrega
- [x] Implementar botão "Iniciar Rota"
- [x] Implementar botão "Chegar no Local"
- [x] Exibir próxima parada com endereço e instruções

## Phase 6: Painel Motoboy - Navegação e Comprovantes
- [ ] Implementar navegação por rota com mapa (Google Maps)
- [ ] Exibir rota traçada e próxima parada
- [ ] Mostrar distância e tempo estimado
- [x] Implementar câmera para capturar foto do comprovante (placeholder)
- [x] Criar formulário para registrar comprovante (nome, documento, parentesco)
- [ ] Validar foto e dados do comprovante
- [ ] Upload de foto para S3
- [x] Armazenar comprovante no banco de dados (usando Context)
- [ ] Implementar botão "Chamar Cliente" (WhatsApp)

## Phase 7: Painel Motoboy - Histórico e Configurações
- [x] Implementar tela de histórico de entregas
- [x] Exibir lista de entregas com status
- [ ] Permitir visualizar foto do comprovante no histórico
- [x] Implementar configurações do motoboy (tema, tamanho de fonte, navegação)
- [ ] Implementar toggle tema claro/escuro
- [ ] Implementar slider de tamanho de fonte
- [ ] Implementar dropdown de navegação (Google Maps ou Waze)
- [x] Implementar logout

## Phase 8: Identidade Visual e Refinamentos
- [x] Aplicar paleta de cores (preto #000000, vermelho #FF0000, branco #FFFFFF)
- [x] Atualizar theme.config.js com cores RL EXPRESS
- [x] Atualizar tailwind.config.js com cores customizadas
- [x] Aplicar identidade visual em todas as telas
- [ ] Verificar contraste e legibilidade
- [ ] Implementar feedback visual (haptics, animações sutis)
- [ ] Testar em iOS e Android
- [ ] Otimizar performance (listas, imagens, GPS)

## Phase 9: Integração com Backend e Serviços Externos
- [ ] Configurar API REST com backend
- [ ] Implementar autenticação no backend (JWT)
- [ ] Integração com Google Maps API (roteirização, geocoding)
- [ ] Integração com WhatsApp API (compartilhamento)
- [ ] Configurar S3 para armazenamento de fotos
- [ ] Implementar WebSocket para atualizações em tempo real
- [ ] Sincronizar dados entre app e backend

## Phase 10: Segurança e Testes
- [ ] Implementar bloqueio de modo avião durante rota
- [ ] Validar GPS obrigatório
- [ ] Criptografar dados sensíveis
- [ ] Implementar testes unitários
- [ ] Implementar testes de integração
- [ ] Testar fluxos end-to-end
- [ ] Validar segurança de dados (tokens, senhas)
- [ ] Testar em dispositivos reais

## Phase 11: Publicação e Entrega
- [ ] Revisar todas as funcionalidades
- [ ] Criar checkpoint final
- [ ] Preparar documentação
- [ ] Publicar no repositório GitHub
- [ ] Entregar projeto ao usuário
