import React, { useState } from 'react';
import { ScrollView, Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { useAuth } from '@/lib/auth-context';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      setError('Telefone e senha são obrigatórios');
      return;
    }

    try {
      setError('');
      await login(phone, password);
      router.replace('/select-user-type');
    } catch (err) {
      setError('Falha na autenticação. Tente novamente.');
      console.error(err);
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        <View className="flex-1 justify-center px-6 py-8 gap-8">
          {/* Logo Section */}
          <View className="items-center gap-2">
            <Text className="text-4xl font-bold text-primary">RL EXPRESS</Text>
            <Text className="text-base text-muted">Sistema Logístico Mobile</Text>
          </View>

          {/* Form Section */}
          <View className="gap-4">
            {/* Phone Input */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Telefone</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="(11) 99999-9999"
                placeholderTextColor="#666666"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                editable={!isLoading}
              />
            </View>

            {/* Password Input */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-foreground">Senha</Text>
              <TextInput
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground text-base"
                placeholder="Digite sua senha"
                placeholderTextColor="#666666"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                editable={!isLoading}
              />
            </View>

            {/* Error Message */}
            {error ? (
              <View className="bg-error/20 border border-error rounded-lg p-3">
                <Text className="text-error text-sm">{error}</Text>
              </View>
            ) : null}

            {/* Login Button */}
            <TouchableOpacity
              className="bg-primary rounded-lg py-4 items-center justify-center active:opacity-80"
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-semibold text-base">Entrar</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Demo Info */}
          <View className="bg-surface border border-border rounded-lg p-4 gap-2">
            <Text className="text-xs font-semibold text-primary">MODO DEMO</Text>
            <Text className="text-xs text-muted leading-relaxed">
              Use qualquer telefone e senha para fazer login. Este é um protótipo de demonstração.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
