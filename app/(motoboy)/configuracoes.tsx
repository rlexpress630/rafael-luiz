import React from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useAuth } from '@/lib/auth-context';

export default function ConfiguracoesScreen() {
  const { logout } = useAuth();

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Configurações</Text>
            <Text className="text-base text-muted">Preferências do painel Motoboy</Text>
          </View>

          {/* Settings Sections */}
          <View className="gap-4">
            {/* Tema */}
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Tema</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity className="flex-1 bg-primary rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-white font-semibold text-sm">Escuro</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-surface border border-border rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-foreground font-semibold text-sm">Claro</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Tamanho de Fonte */}
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Tamanho da Fonte</Text>
              <View className="flex-row gap-2 items-center justify-between">
                <Text className="text-sm text-muted">Pequeno</Text>
                <View className="flex-1 h-1 bg-border rounded-full mx-2" />
                <Text className="text-sm text-muted">Grande</Text>
              </View>
            </View>

            {/* Navegação */}
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              <Text className="text-base font-semibold text-foreground">Navegação</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity className="flex-1 bg-primary rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-white font-semibold text-sm">Google Maps</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-surface border border-border rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-foreground font-semibold text-sm">Waze</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Notificações */}
            <View className="bg-surface rounded-xl p-4 border border-border gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-foreground">Notificações</Text>
                <View className="w-12 h-7 bg-primary rounded-full" />
              </View>
              <Text className="text-xs text-muted">Receber alertas de novos pedidos</Text>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity 
            className="bg-error/20 border border-error rounded-lg py-4 items-center mt-auto active:opacity-80"
            onPress={logout}
          >
            <Text className="text-error font-semibold text-base">Sair</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
