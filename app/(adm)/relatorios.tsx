import React from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';

export default function RelatoriosScreen() {
  return (
    <ScreenContainer className="p-6 items-center justify-center">
      <View className="gap-4 items-center">
        <Text className="text-3xl font-bold text-foreground">Relatórios</Text>
        <Text className="text-base text-muted text-center">
          Gráficos e estatísticas em desenvolvimento
        </Text>
      </View>
    </ScreenContainer>
  );
}
