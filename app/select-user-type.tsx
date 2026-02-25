import React from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useAuth, type UserType } from '@/lib/auth-context';

export default function SelectUserTypeScreen() {
  const router = useRouter();
  const { selectUserType } = useAuth();

  const handleSelectType = (type: UserType) => {
    selectUserType(type);
    if (type === 'adm') {
      router.replace('/(adm)' as any);
    } else {
      router.replace('/(motoboy)' as any);
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        <View className="flex-1 justify-center px-6 py-8 gap-8">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">Selecione seu Painel</Text>
            <Text className="text-base text-muted text-center">
              Escolha como você deseja acessar o RL EXPRESS
            </Text>
          </View>

          {/* Option Cards */}
          <View className="gap-4">
            {/* ADM Panel */}
            <TouchableOpacity
              className="bg-surface border-2 border-primary rounded-2xl p-6 gap-3 active:opacity-80"
              onPress={() => handleSelectType('adm')}
            >
              <Text className="text-2xl font-bold text-primary">🏢 Painel ADM</Text>
              <Text className="text-sm text-muted leading-relaxed">
                Gerenciar pedidos, motoboys, rotas e visualizar relatórios em tempo real.
              </Text>
              <View className="flex-row gap-2 mt-2">
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Pedidos</Text>
                </View>
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Mapa</Text>
                </View>
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Relatórios</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Motoboy Panel */}
            <TouchableOpacity
              className="bg-surface border-2 border-primary rounded-2xl p-6 gap-3 active:opacity-80"
              onPress={() => handleSelectType('motoboy')}
            >
              <Text className="text-2xl font-bold text-primary">🛵 Painel Motoboy</Text>
              <Text className="text-sm text-muted leading-relaxed">
                Receber pedidos, navegar por rotas e registrar comprovantes de entrega.
              </Text>
              <View className="flex-row gap-2 mt-2">
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Rotas</Text>
                </View>
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Entregas</Text>
                </View>
                <View className="bg-primary/20 rounded-lg px-3 py-1">
                  <Text className="text-xs text-primary font-semibold">Histórico</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
