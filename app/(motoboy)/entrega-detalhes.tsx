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
    default:
      return status;
  }
};

export default function EntregaDetalhesScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getPedidoById, updatePedido } = usePedidos();
  const [isLoading, setIsLoading] = useState(false);

  const pedido = getPedidoById(id as string);

  if (!pedido) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-foreground text-lg">Entrega não encontrada</Text>
      </ScreenContainer>
    );
  }

  const handleStartDelivery = async () => {
    setIsLoading(true);
    try {
      if (pedido.status === 'pendente') {
        updatePedido(pedido.id, { status: 'em_rota' });
      }
      setTimeout(() => setIsLoading(false), 300);
    } catch (error) {
      setIsLoading(false);
      alert('Erro ao iniciar entrega');
    }
  };

  const handleNavigate = () => {
    // In a real app, this would open Google Maps or Waze
    alert('Abrindo navegação para: ' + pedido.endereco.rua + ', ' + pedido.endereco.numero);
  };

  const handleCompleteDelivery = () => {
    router.push({
      pathname: '/(motoboy)/registrar-comprovante',
      params: { id: pedido.id }
    } as any);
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

          {/* Comprovante */}
          {pedido.comprovante && (
            <View className="bg-success/20 border border-success rounded-2xl p-4 gap-3">
              <Text className="text-base font-semibold text-success">✓ Entrega Confirmada</Text>
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-muted">Recebedor:</Text>
                  <Text className="text-sm text-foreground font-semibold">
                    {pedido.comprovante.nomeRecebedor}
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

          {/* Action Buttons */}
          <View className="gap-3 mt-4">
            {pedido.status === 'pendente' && (
              <TouchableOpacity
                className="bg-warning rounded-lg py-3 items-center active:opacity-80"
                onPress={handleStartDelivery}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text className="text-white font-semibold text-base">Iniciar Entrega</Text>
                )}
              </TouchableOpacity>
            )}

            {pedido.status === 'em_rota' && (
              <>
                <TouchableOpacity
                  className="bg-primary rounded-lg py-3 items-center active:opacity-80"
                  onPress={handleNavigate}
                >
                  <Text className="text-white font-semibold text-base">📍 Navegar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="bg-success rounded-lg py-3 items-center active:opacity-80"
                  onPress={handleCompleteDelivery}
                >
                  <Text className="text-white font-semibold text-base">Registrar Comprovante</Text>
                </TouchableOpacity>
              </>
            )}

            {pedido.status === 'entregue' && (
              <TouchableOpacity
                className="bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
                onPress={() => router.back()}
              >
                <Text className="text-foreground font-semibold text-base">Voltar</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
