import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { usePedidos, type StatusPedido } from '@/lib/pedidos-context';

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

export default function PedidosScreen() {
  const router = useRouter();
  const { pedidos } = usePedidos();
  const [filter, setFilter] = useState<string>('todos');

  const filteredPedidos = filter === 'todos' 
    ? pedidos 
    : pedidos.filter(p => p.status === filter);

  const renderPedido = ({ item }: { item: any }) => (
    <TouchableOpacity 
      className="bg-surface rounded-xl p-4 mb-3 border border-border active:opacity-80"
      onPress={() => router.push({
        pathname: '/(adm)/pedido-detalhes',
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
          <View className={`border rounded-full px-3 py-1 ${getStatusColor(item.status)}`}>
            <Text className={`text-xs font-semibold`}>
              {getStatusLabel(item.status)}
            </Text>
          </View>
        </View>

        {/* Details */}
        <View className="gap-1 mt-2">
          <Text className="text-sm text-muted">
            {item.endereco.rua}, {item.endereco.numero} - {item.endereco.bairro}
          </Text>
          <Text className="text-xs text-muted">Motoboy: {item.motoboy || '-'}</Text>
          <Text className="text-xs text-muted">{item.dataCriacao}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-6">
      <View className="flex-1 gap-4">
        {/* Header */}
        <View className="gap-2">
          <Text className="text-3xl font-bold text-foreground">Pedidos</Text>
          <Text className="text-base text-muted">Total: {filteredPedidos.length}</Text>
        </View>

        {/* Filters */}
        <View className="flex-row gap-2">
          {[
            { label: 'Todos', value: 'todos' },
            { label: 'Pendente', value: 'pendente' },
            { label: 'Em Rota', value: 'em_rota' },
            { label: 'Entregue', value: 'entregue' },
          ].map((f) => (
            <TouchableOpacity
              key={f.value}
              className={`px-4 py-2 rounded-full border ${
                filter === f.value
                  ? 'bg-primary border-primary'
                  : 'bg-surface border-border'
              } active:opacity-80`}
              onPress={() => setFilter(f.value)}
            >
              <Text
                className={`text-xs font-semibold ${
                  filter === f.value ? 'text-white' : 'text-foreground'
                }`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pedidos List */}
        <FlatList
          data={filteredPedidos}
          renderItem={renderPedido}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        {/* New Order Button */}
        <TouchableOpacity 
          className="bg-primary rounded-lg py-4 items-center active:opacity-80 mt-4"
          onPress={() => router.push('/(adm)/novo-pedido' as any)}
        >
          <Text className="text-white font-semibold text-base">+ Novo Pedido</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
