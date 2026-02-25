import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { usePedidos } from '@/lib/pedidos-context';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'entregue':
      return 'bg-success/20 border-success text-success';
    case 'em_rota':
      return 'bg-warning/20 border-warning text-warning';
    case 'pendente':
      return 'bg-primary/20 border-primary text-primary';
    case 'cancelado':
      return 'bg-error/20 border-error text-error';
    default:
      return 'bg-muted/20 border-muted text-muted';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'entregue':
      return 'Entregue';
    case 'em_rota':
      return 'Em Rota';
    case 'pendente':
      return 'Pendente';
    case 'cancelado':
      return 'Cancelado';
    default:
      return status;
  }
};

export default function PedidoDetalhesScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getPedidoById, updatePedido } = usePedidos();
  const [isLoading, setIsLoading] = useState(false);

  const pedido = getPedidoById(id as string);

  if (!pedido) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-foreground text-lg">Pedido não encontrado</Text>
      </ScreenContainer>
    );
  }

  const handleStatusChange = async (newStatus: string) => {
    setIsLoading(true);
    try {
      updatePedido(pedido.id, { status: newStatus as any });
      setTimeout(() => setIsLoading(false), 300);
    } catch (error) {
      setIsLoading(false);
      alert('Erro ao atualizar status');
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-primary text-base font-semibold">← Voltar</Text>
            </TouchableOpacity>
            <Text className="text-3xl font-bold text-foreground mt-2">{pedido.cliente}</Text>
            <Text className="text-base text-muted">ID: {pedido.id}</Text>
          </View>

          {/* Status */}
          <View className={`border rounded-2xl p-4 gap-2 ${getStatusColor(pedido.status)}`}>
            <Text className="text-xs font-semibold">STATUS ATUAL</Text>
            <Text className="text-2xl font-bold">{getStatusLabel(pedido.status)}</Text>
          </View>

          {/* Informações do Cliente */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-base font-semibold text-foreground">Informações do Cliente</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Telefone:</Text>
                <Text className="text-sm text-foreground font-semibold">{pedido.telefone}</Text>
              </View>
            </View>
          </View>

          {/* Endereço */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-base font-semibold text-foreground">Endereço de Entrega</Text>
            <View className="gap-2">
              <Text className="text-sm text-foreground">
                {pedido.endereco.rua}, {pedido.endereco.numero}
              </Text>
              <Text className="text-sm text-muted">{pedido.endereco.bairro}</Text>
              <Text className="text-sm text-muted">
                {pedido.endereco.cep} - {pedido.endereco.cidade}, {pedido.endereco.estado}
              </Text>
            </View>
          </View>

          {/* Observações */}
          {pedido.observacoes && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Observações</Text>
              <Text className="text-sm text-muted">{pedido.observacoes}</Text>
            </View>
          )}

          {/* Motoboy */}
          {pedido.motoboy && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Motoboy Responsável</Text>
              <Text className="text-sm text-foreground">{pedido.motoboy}</Text>
            </View>
          )}

          {/* Comprovante */}
          {pedido.comprovante && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Comprovante de Entrega</Text>
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Recebedor:</Text>
                  <Text className="text-sm text-foreground font-semibold">
                    {pedido.comprovante.nomeRecebedor}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Documento:</Text>
                  <Text className="text-sm text-foreground font-semibold">
                    {pedido.comprovante.documento}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Parentesco:</Text>
                  <Text className="text-sm text-foreground font-semibold">
                    {pedido.comprovante.parentesco}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Data:</Text>
                  <Text className="text-sm text-foreground font-semibold">
                    {pedido.comprovante.data}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Status Change Buttons */}
          {pedido.status !== 'entregue' && pedido.status !== 'cancelado' && (
            <View className="gap-3 mt-4">
              <Text className="text-sm font-semibold text-foreground">Alterar Status</Text>
              {pedido.status === 'pendente' && (
                <TouchableOpacity
                  className="bg-warning rounded-lg py-3 items-center active:opacity-80"
                  onPress={() => handleStatusChange('em_rota')}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text className="text-white font-semibold text-base">Iniciar Rota</Text>
                  )}
                </TouchableOpacity>
              )}
              {pedido.status === 'em_rota' && (
                <TouchableOpacity
                  className="bg-success rounded-lg py-3 items-center active:opacity-80"
                  onPress={() => handleStatusChange('entregue')}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text className="text-white font-semibold text-base">Marcar como Entregue</Text>
                  )}
                </TouchableOpacity>
              )}
              <TouchableOpacity
                className="bg-error/20 border border-error rounded-lg py-3 items-center active:opacity-80"
                onPress={() => handleStatusChange('cancelado')}
                disabled={isLoading}
              >
                <Text className="text-error font-semibold text-base">Cancelar Pedido</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
