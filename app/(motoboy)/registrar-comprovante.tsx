import React, { useState } from 'react';
import { ScrollView, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { usePedidos } from '@/lib/pedidos-context';

export default function RegistrarComprovanteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getPedidoById, updatePedido } = usePedidos();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    nomeRecebedor: '',
    documento: '',
    parentesco: 'Próprio',
  });

  const pedido = getPedidoById(id as string);

  if (!pedido) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-foreground text-lg">Entrega não encontrada</Text>
      </ScreenContainer>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.nomeRecebedor.trim() || !formData.documento.trim()) {
      alert('Preencha os campos obrigatórios');
      return;
    }

    setIsLoading(true);
    try {
      updatePedido(pedido.id, {
        status: 'entregue',
        dataEntrega: new Date().toISOString().split('T')[0],
        comprovante: {
          foto: 'https://via.placeholder.com/300',
          nomeRecebedor: formData.nomeRecebedor,
          documento: formData.documento,
          parentesco: formData.parentesco,
          data: new Date().toISOString().split('T')[0],
        },
      });

      setTimeout(() => {
        setIsLoading(false);
        alert('Entrega confirmada com sucesso!');
        router.replace('/(motoboy)/pedidos' as any);
      }, 500);
    } catch (error) {
      setIsLoading(false);
      alert('Erro ao registrar comprovante');
    }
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
            <Text className="text-3xl font-bold text-foreground mt-2">Registrar Comprovante</Text>
            <Text className="text-base text-muted">Entrega para {pedido.cliente}</Text>
          </View>

          {/* Endereço */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-2">
            <Text className="text-sm text-muted font-semibold">Local da Entrega</Text>
            <Text className="text-sm text-foreground">
              {pedido.endereco.rua}, {pedido.endereco.numero}
            </Text>
            <Text className="text-xs text-muted">{pedido.endereco.bairro}</Text>
          </View>

          {/* Foto (Placeholder) */}
          <View className="bg-surface rounded-2xl p-6 border border-border items-center justify-center gap-3" style={{ minHeight: 200 }}>
            <Text className="text-4xl">📷</Text>
            <Text className="text-sm text-muted text-center">Foto do comprovante</Text>
            <TouchableOpacity className="bg-primary rounded-lg px-6 py-2 active:opacity-80">
              <Text className="text-white font-semibold text-sm">Tirar Foto</Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Nome do Recebedor */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Nome de Quem Recebeu *</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="João Silva"
                placeholderTextColor="#666666"
                value={formData.nomeRecebedor}
                onChangeText={(value) => handleInputChange('nomeRecebedor', value)}
                editable={!isLoading}
              />
            </View>

            {/* Documento */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Documento ou Telefone *</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="123.456.789-00 ou (11) 99999-9999"
                placeholderTextColor="#666666"
                value={formData.documento}
                onChangeText={(value) => handleInputChange('documento', value)}
                editable={!isLoading}
              />
            </View>

            {/* Grau de Parentesco */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Grau de Parentesco</Text>
              <View className="flex-row gap-2">
                {['Próprio', 'Vizinho', 'Parente', 'Outro'].map((option) => (
                  <TouchableOpacity
                    key={option}
                    className={`flex-1 px-3 py-2 rounded-lg border ${
                      formData.parentesco === option
                        ? 'bg-primary border-primary'
                        : 'bg-surface border-border'
                    } active:opacity-80`}
                    onPress={() => handleInputChange('parentesco', option)}
                  >
                    <Text
                      className={`text-xs font-semibold text-center ${
                        formData.parentesco === option ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Buttons */}
          <View className="gap-3 mt-4">
            <TouchableOpacity
              className="bg-success rounded-lg py-4 items-center justify-center active:opacity-80"
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-semibold text-base">✓ Confirmar Entrega</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-surface border border-border rounded-lg py-4 items-center active:opacity-80"
              onPress={() => router.back()}
              disabled={isLoading}
            >
              <Text className="text-foreground font-semibold text-base">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
