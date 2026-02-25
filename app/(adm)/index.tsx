import React from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useAuth } from '@/lib/auth-context';
import { usePedidos } from '@/lib/pedidos-context';

export default function ADMDashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  const { pedidos } = usePedidos();
  
  const totalPedidos = pedidos.length;
  const entregueHoje = pedidos.filter(p => p.status === 'entregue').length;
  const emRota = pedidos.filter(p => p.status === 'em_rota').length;

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Dashboard ADM</Text>
            <Text className="text-base text-muted">Bem-vindo ao RL EXPRESS</Text>
          </View>

          {/* Stats Cards */}
          <View className="gap-3">
            {/* Total Pedidos */}
            <View className="bg-surface rounded-2xl p-6 gap-2 border border-border">
              <Text className="text-sm text-muted font-semibold">Total de Pedidos</Text>
              <Text className="text-4xl font-bold text-primary">{totalPedidos}</Text>
              <Text className="text-xs text-muted">Cadastrados no sistema</Text>
            </View>

            {/* Entregues */}
            <View className="bg-surface rounded-2xl p-6 gap-2 border border-border">
              <Text className="text-sm text-muted font-semibold">Entregues</Text>
              <Text className="text-4xl font-bold text-success">{entregueHoje}</Text>
              <Text className="text-xs text-muted">Concluídos com sucesso</Text>
            </View>

            {/* Em Rota */}
            <View className="bg-surface rounded-2xl p-6 gap-2 border border-border">
              <Text className="text-sm text-muted font-semibold">Em Rota</Text>
              <Text className="text-4xl font-bold text-warning">{emRota}</Text>
              <Text className="text-xs text-muted">Sendo entregues agora</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-3 mt-4">
            <TouchableOpacity 
              className="bg-primary rounded-lg py-4 items-center active:opacity-80"
              onPress={() => router.push('/(adm)/novo-pedido' as any)}
            >
              <Text className="text-white font-semibold text-base">+ Novo Pedido</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="bg-surface border border-border rounded-lg py-4 items-center active:opacity-80"
              onPress={() => router.push('/(adm)/mapa' as any)}
            >
              <Text className="text-foreground font-semibold text-base">Ver Mapa</Text>
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity 
            className="bg-error/20 border border-error rounded-lg py-3 items-center mt-auto active:opacity-80"
            onPress={logout}
          >
            <Text className="text-error font-semibold text-base">Sair</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
