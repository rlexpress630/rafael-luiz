import React from 'react';
import { ScrollView, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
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

export default function PedidosScreen() {
  const router = useRouter();
  const { pedidos } = usePedidos();

  // Pedidos atribuídos ao motoboy (mock: todos os pedidos)
  const meusPedidos = pedidos.map((p, index) => ({
    ...p,
    ordem: index + 1,
    distancia: `${(Math.random() * 5 + 1).toFixed(1)} km`,
  }));

  const renderEntrega = ({ item }: { item: any }) => (
    <TouchableOpacity 
      className="bg-surface rounded-xl p-4 mb-3 border border-border active:opacity-80"
      onPress={() => router.push({
        pathname: '/(motoboy)/entrega-detalhes',
        params: { id: item.id }
      } as any)}
    >
      <View className="gap-2">
        {/* Header */}
        <View className="flex-row justify-between items-start gap-2">
          <View className="flex-1 gap-1">
            <View className="flex-row items-center gap-2">
              <View className="bg-primary rounded-full w-6 h-6 items-center justify-center">
                <Text className="text-white text-xs font-bold">{item.ordem}</Text>
              </View>
              <Text className="text-base font-semibold text-foreground flex-1">{item.cliente}</Text>
            </View>
          </View>
          <View className={`border rounded-full px-3 py-1 ${getStatusColor(item.status)}`}>
            <Text className={`text-xs font-semibold`}>
              {getStatusLabel(item.status)}
            </Text>
          </View>
        </View>

        {/* Details */}
        <View className="gap-1 mt-2 ml-8">
          <Text className="text-sm text-muted">
            {item.endereco.rua}, {item.endereco.numero} - {item.endereco.bairro}
          </Text>
          <View className="flex-row gap-4 mt-1">
            <Text className="text-xs text-muted">{item.distancia}</Text>
            <Text className="text-xs text-muted">{item.telefone}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-6">
      <View className="flex-1 gap-4">
        {/* Header */}
        <View className="gap-2">
          <Text className="text-3xl font-bold text-foreground">Meus Pedidos</Text>
          <Text className="text-base text-muted">Total: {meusPedidos.length}</Text>
        </View>

        {/* Entregas List */}
        <FlatList
          data={meusPedidos}
          renderItem={renderEntrega}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        {/* Start Route Button */}
        <TouchableOpacity className="bg-primary rounded-lg py-4 items-center active:opacity-80 mt-4">
          <Text className="text-white font-semibold text-base">Iniciar Rota</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
