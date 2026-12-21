import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#170C40', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F2E1AE', 
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    color: '#D9CEAD', 
    textAlign: 'center',
  },
});