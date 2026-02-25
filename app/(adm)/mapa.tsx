import React from 'react';
import { Text, View } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';

export default function MapaScreen() {
  return (
    <ScreenContainer className="p-6 items-center justify-center">
      <View className="gap-4 items-center">
        <Text className="text-3xl font-bold text-foreground">Mapa de Motoboys</Text>
        <Text className="text-base text-muted text-center">
          Integração com Google Maps em desenvolvimento
        </Text>
      </View>
    </ScreenContainer>
  );
}
