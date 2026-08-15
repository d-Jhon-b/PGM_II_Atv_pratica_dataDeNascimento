import React from 'react';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import {View, StyleSheet,Platform,StatusBar } from 'react-native'
import CalculadoraScreen from './src/screens/CalculadoraScreen';

const App: React.FC = () => {
  return (
    // <SafeAreaProvider>
      // <CalculadoraScreen />
    // </SafeAreaProvider>

    <View style={style.container}>
      <CalculadoraScreen />
    </View>
  );
};

export default App;

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 40, 
    paddingHorizontal: 20,
  },
})