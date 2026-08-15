import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, SafeAreaView, Alert } from 'react-native';
import { calcularIdadeCompleta, mascararData, ResultadoIdade } from '../utils/calcIdade';

const CalculadoraScreen: React.FC = () => {
  const [dataNascimento, setDataNascimento] = useState('');
  const [resultado, setResultado] = useState<ResultadoIdade | null>(null);

  const handleMudarTexto = (texto: string) => {
    setDataNascimento(mascararData(texto));
  };

  const processarDados = () => {
    if (dataNascimento.length < 10) {
      Alert.alert("Atenção", "Por favor, insira uma data completa no formato DD/MM/AAAA.");
      return;
    }

    const res = calcularIdadeCompleta(dataNascimento);
    if (res) {
      setResultado(res);
    } else {
      Alert.alert("Erro", "Data de nascimento inválida ou no futuro.");
      setResultado(null);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeView}>
        <View style={styles.card}>
          <Text style={styles.titulo}>Calculadora de Idade Médica</Text>
          <Text style={styles.subtitulo}>Digite sua data de nascimento para diagnóstico</Text>
          
          <TextInput
            style={styles.input}
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#888"
            onChangeText={handleMudarTexto}
            value={dataNascimento}
            keyboardType="number-pad"
            maxLength={10}
          />

          <View style={styles.botaoContainer}>
            <Button
              disabled={dataNascimento.length !== 10}
              onPress={processarDados}
              title="Calcular Idade"
              color="#0066cc"
            />
          </View>
        </View>

        {resultado && (
          <View style={styles.resultadoCard}>
            <Text style={styles.resultadoTitulo}>Resultado:</Text>
            <Text style={styles.resultadoTexto}>
              Você tem exatos <Text style={styles.destaque}>{resultado.anos}</Text> anos,{' '}
              <Text style={styles.destaque}>{resultado.meses}</Text> meses e{' '}
              <Text style={styles.destaque}>{resultado.dias}</Text> dias de vida.
            </Text>
            
            <View style={styles.linhaDivisoria} />
            
            <Text style={styles.resultadoTexto}>
              Classificação: <Text style={styles.classificacaoText}>{resultado.faixaEtaria}</Text>
            </Text>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f8',
    justifyContent: 'center',
    padding: 16,
  },
  safeView: {
    width: '100%',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    color: '#333',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: '100%',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  botaoContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  resultadoCard: {
    backgroundColor: '#e6f7ff',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#91d5ff',
  },
  resultadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0050b3',
    marginBottom: 10,
    textAlign: 'center',
  },
  resultadoTexto: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    lineHeight: 24,
  },
  destaque: {
    fontWeight: 'bold',
    color: '#0066cc',
  },
  linhaDivisoria: {
    height: 1,
    backgroundColor: '#91d5ff',
    marginVertical: 15,
  },
  classificacaoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#cf1322',
    textTransform: 'uppercase',
  }
});

export default CalculadoraScreen;