import React from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useAuth } from '@/lib/auth-context';
import { usePedidos } from '@/lib/pedidos-context';

export default function MototboyDashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  const { pedidos } = usePedidos();

  // Pedidos atribuídos ao motoboy (mock: todos os pedidos pendentes/em_rota)
  const meusPedidos = pedidos.filter(p => p.status === 'pendente' || p.status === 'em_rota');
  const proximaEntrega = meusPedidos[0];
  const entregasCompletas = pedidos.filter(p => p.status === 'entregue').length;
  const progressoRota = meusPedidos.length > 0 
    ? Math.round((entregasCompletas / (entregasCompletas + meusPedidos.length)) * 100) 
    : 0;

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Dashboard Motoboy</Text>
            <Text className="text-base text-muted">Bem-vindo ao RL EXPRESS</Text>
          </View>

          {/* Próxima Entrega */}
          {proximaEntrega ? (
            <View className="bg-primary rounded-2xl p-6 gap-3 border border-primary">
              <Text className="text-sm text-white font-semibold">PRÓXIMA ENTREGA</Text>
              <Text className="text-2xl font-bold text-white">{proximaEntrega.cliente}</Text>
              <Text className="text-sm text-white/80">
                {proximaEntrega.endereco.rua}, {proximaEntrega.endereco.numero} - {proximaEntrega.endereco.bairro}
              </Text>
              <View className="flex-row gap-2 mt-2">
                <View className="bg-white/20 rounded-lg px-3 py-1 flex-1">
                  <Text className="text-xs text-white font-semibold">Pendente</Text>
                </View>
                <View className="bg-white/20 rounded-lg px-3 py-1 flex-1">
                  <Text className="text-xs text-white font-semibold">{proximaEntrega.telefone}</Text>
                </View>
              </View>
            </View>
          ) : (
            <View className="bg-primary rounded-2xl p-6 gap-3 border border-primary items-center">
              <Text className="text-sm text-white font-semibold">SEM ENTREGAS PENDENTES</Text>
              <Text className="text-lg text-white font-bold">Parabéns! 🎉</Text>
              <Text className="text-sm text-white/80 text-center">Todas as entregas foram concluídas</Text>
            </View>
          )}

          {/* Progresso da Rota */}
          <View className="bg-surface rounded-2xl p-6 gap-3 border border-border">
            <Text className="text-sm text-muted font-semibold">PROGRESSO DA ROTA</Text>
            <Text className="text-4xl font-bold text-primary">{entregasCompletas} de {entregasCompletas + meusPedidos.length}</Text>
            <Text className="text-sm text-muted">entregas completadas</Text>
            <View className="h-2 bg-border rounded-full mt-2 overflow-hidden">
              <View 
                className="h-full bg-primary" 
                style={{ width: `${progressoRota}%` }} 
              />
            </View>
          </View>

          {/* Estatísticas */}
          <View className="gap-3">
            <View className="bg-surface rounded-2xl p-4 border border-border gap-2">
              <Text className="text-sm text-muted font-semibold">Entregas Pendentes</Text>
              <Text className="text-3xl font-bold text-warning">{meusPedidos.length}</Text>
            </View>
            <View className="bg-surface rounded-2xl p-4 border border-border gap-2">
              <Text className="text-sm text-muted font-semibold">Entregas Completas</Text>
              <Text className="text-3xl font-bold text-success">{entregasCompletas}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            <TouchableOpacity 
              className="bg-primary rounded-lg py-4 items-center active:opacity-80"
              onPress={() => router.push('/(motoboy)/pedidos' as any)}
            >
              <Text className="text-white font-semibold text-base">Iniciar Rota</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="bg-surface border border-border rounded-lg py-4 items-center active:opacity-80"
              onPress={() => router.push('/(motoboy)/pedidos' as any)}
            >
              <Text className="text-foreground font-semibold text-base">Meus Pedidos</Text>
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
