import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';


import React, {useState, useEffect} from 'react'

type FaixaDeIdade = 'adulto'|'jovem'|'idoso'
interface Usuario{
  faixaDeIdade: FaixaDeIdade
}

const App:React.FC=()=>{
  const [idade,setIdade]=useState('')
  const [res,setRes]=useState<FaixaDeIdade|''>('')
  const [ativo, setAtivo]=useState(false)


  useEffect(()=>{
    idade?setAtivo(false):setAtivo(true)
  },[idade])  
  

  const calcularFaixaetaria = () => {
    const idadeNum = Number(idade);
    
    if (idadeNum <= 19) {
      setRes('jovem');
    } else if (idadeNum <= 59) {
      setRes('adulto');
    } else {
      setRes('idoso'); 
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeView}>
          <Text style={styles.textConntent}>Entrada de dados abaixo</Text>
          <TextInput style={styles.input}
          placeholder="Insira Sesus dados"
          onChangeText={setIdade}
          value={idade}
          keyboardType="number-pad"
          />

          <Button
          disabled={ativo}
          onPress={calcularFaixaetaria}
          title='Enviar'
          />
      </SafeAreaView>
        <Text style={styles.resultadoText}>
          {res}
        </Text>
    </View>
  );
}
export default App
const styles = StyleSheet.create({
  container: {
    gap: 5,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  safeView: {
    width: '100%',
    alignContent: 'center',
    gap: 15, 
    paddingHorizontal: 20,
  },
  input: {
    backgroundColor: 'white',
    color: 'black',
    padding: 10,
    borderWidth: 2,
    borderColor: 'black',
    borderRadius: 5,
    width: '100%',
  },
  textConntent: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultadoText: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
  }
});