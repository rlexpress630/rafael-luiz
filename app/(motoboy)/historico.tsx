import React from 'react';
import { ScrollView, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { usePedidos } from '@/lib/pedidos-context';

export default function HistoricoScreen() {
  const router = useRouter();
  const { pedidos } = usePedidos();

  // Apenas entregas completadas
  const historico = pedidos.filter(p => p.status === 'entregue');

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
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">{item.cliente}</Text>
            <Text className="text-xs text-muted mt-1">ID: {item.id}</Text>
          </View>
          <View className="bg-success/20 border border-success rounded-full px-3 py-1">
            <Text className="text-xs text-success font-semibold">Entregue</Text>
          </View>
        </View>

        {/* Details */}
        <View className="gap-1 mt-2">
          <Text className="text-sm text-muted">
            {item.endereco.rua}, {item.endereco.numero} - {item.endereco.bairro}
          </Text>
          <View className="flex-row gap-4 mt-2">
            <Text className="text-xs text-muted">⏰ {item.dataEntrega || 'Sem data'}</Text>
            <Text className="text-xs text-muted">👤 {item.comprovante?.nomeRecebedor || '-'}</Text>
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
          <Text className="text-3xl font-bold text-foreground">Histórico</Text>
          <Text className="text-base text-muted">Total entregue: {historico.length}</Text>
        </View>

        {/* Stats */}
        <View className="bg-success/20 border border-success rounded-2xl p-4 gap-2">
          <Text className="text-sm text-success font-semibold">Entregas Completadas</Text>
          <Text className="text-3xl font-bold text-success">{historico.length}</Text>
        </View>

        {/* Historico List */}
        {historico.length > 0 ? (
          <FlatList
            data={historico}
            renderItem={renderEntrega}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View className="flex-1 items-center justify-center gap-3">
            <Text className="text-4xl">📭</Text>
            <Text className="text-foreground text-lg font-semibold">Nenhuma entrega completada</Text>
            <Text className="text-muted text-sm text-center">
              Suas entregas completadas aparecerão aqui
            </Text>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
