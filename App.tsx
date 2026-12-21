import React from 'react';
import { StyleSheet, View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Presiona el botón para recibir un saludo</Text>
      <Button
        title="HOLA PROFE" 
        color="#BFA399"           
        onPress={() => Alert.alert('Excelente')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0D4C2',  
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  texto: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B473B', 
    marginBottom: 24,
    textAlign: 'center',
  },
});