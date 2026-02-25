import React, { useState } from 'react';
import { ScrollView, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { usePedidos } from '@/lib/pedidos-context';

export default function NovoPedidoScreen() {
  const router = useRouter();
  const { addPedido } = usePedidos();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    cliente: '',
    telefone: '',
    rua: '',
    numero: '',
    bairro: '',
    cep: '',
    cidade: 'São Paulo',
    estado: 'SP',
    observacoes: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.cliente.trim() || !formData.telefone.trim() || !formData.rua.trim()) {
      alert('Preencha os campos obrigatórios');
      return;
    }

    setIsLoading(true);
    try {
      addPedido({
        cliente: formData.cliente,
        telefone: formData.telefone,
        endereco: {
          rua: formData.rua,
          numero: formData.numero,
          bairro: formData.bairro,
          cep: formData.cep,
          cidade: formData.cidade,
          estado: formData.estado,
        },
        status: 'pendente',
        observacoes: formData.observacoes,
      });
      
      setTimeout(() => {
        setIsLoading(false);
        router.back();
      }, 500);
    } catch (error) {
      setIsLoading(false);
      alert('Erro ao criar pedido');
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Novo Pedido</Text>
            <Text className="text-base text-muted">Preencha os dados do cliente e endereço</Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            {/* Cliente */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Nome do Cliente *</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="João Silva"
                placeholderTextColor="#666666"
                value={formData.cliente}
                onChangeText={(value) => handleInputChange('cliente', value)}
                editable={!isLoading}
              />
            </View>

            {/* Telefone */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Telefone *</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="(11) 99999-9999"
                placeholderTextColor="#666666"
                keyboardType="phone-pad"
                value={formData.telefone}
                onChangeText={(value) => handleInputChange('telefone', value)}
                editable={!isLoading}
              />
            </View>

            {/* Rua */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Rua *</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="Rua A"
                placeholderTextColor="#666666"
                value={formData.rua}
                onChangeText={(value) => handleInputChange('rua', value)}
                editable={!isLoading}
              />
            </View>

            {/* Número e Bairro */}
            <View className="flex-row gap-3">
              <View className="flex-1 gap-2">
                <Text className="text-sm font-semibold text-foreground">Número</Text>
                <TextInput
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                  placeholder="123"
                  placeholderTextColor="#666666"
                  keyboardType="number-pad"
                  value={formData.numero}
                  onChangeText={(value) => handleInputChange('numero', value)}
                  editable={!isLoading}
                />
              </View>
              <View className="flex-1 gap-2">
                <Text className="text-sm font-semibold text-foreground">Bairro</Text>
                <TextInput
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                  placeholder="Centro"
                  placeholderTextColor="#666666"
                  value={formData.bairro}
                  onChangeText={(value) => handleInputChange('bairro', value)}
                  editable={!isLoading}
                />
              </View>
            </View>

            {/* CEP */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">CEP</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="01310-100"
                placeholderTextColor="#666666"
                value={formData.cep}
                onChangeText={(value) => handleInputChange('cep', value)}
                editable={!isLoading}
              />
            </View>

            {/* Cidade e Estado */}
            <View className="flex-row gap-3">
              <View className="flex-1 gap-2">
                <Text className="text-sm font-semibold text-foreground">Cidade</Text>
                <TextInput
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                  placeholder="São Paulo"
                  placeholderTextColor="#666666"
                  value={formData.cidade}
                  onChangeText={(value) => handleInputChange('cidade', value)}
                  editable={!isLoading}
                />
              </View>
              <View className="flex-1 gap-2">
                <Text className="text-sm font-semibold text-foreground">Estado</Text>
                <TextInput
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                  placeholder="SP"
                  placeholderTextColor="#666666"
                  value={formData.estado}
                  onChangeText={(value) => handleInputChange('estado', value)}
                  editable={!isLoading}
                  maxLength={2}
                />
              </View>
            </View>

            {/* Observações */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Observações</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="Instruções especiais para entrega"
                placeholderTextColor="#666666"
                multiline
                numberOfLines={3}
                value={formData.observacoes}
                onChangeText={(value) => handleInputChange('observacoes', value)}
                editable={!isLoading}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Buttons */}
          <View className="gap-3 mt-4">
            <TouchableOpacity
              className="bg-primary rounded-lg py-4 items-center justify-center active:opacity-80"
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-semibold text-base">Criar Pedido</Text>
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
