import React from 'react';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi agenda</Text>
      <Text style={styles.subtitulo}>Estudiante: Tu Nombre</Text>

      <Button title="Clases" onPress={() => Alert.alert('Clases', 'Tienes clase de Programación')} />
      <Button title="Actividades" onPress={() => Alert.alert('Actividades', 'Entrenamiento a las 4 PM')} />
      <Button title="Recordatorios" onPress={() => Alert.alert('Recordatorios', 'Entregar la tarea')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 15,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
});