import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  const miNombre = "Viviana Cajas"; 

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi agenda</Text>
      <Text style={styles.subtitulo}>Estudiante: {miNombre}</Text>

      <TouchableOpacity 
        style={[styles.boton, { backgroundColor: '#535473' }]} 
        onPress={() => Alert.alert('Clases', 'Tienes clase de Programación')}
      >
        <Text style={styles.textoBoton}>Clases</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.boton, { backgroundColor: '#170C40' }]} 
        onPress={() => Alert.alert('Actividades', 'Entrenamiento a las 4 PM')}
      >
        <Text style={styles.textoBoton}>Actividades</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.boton, { backgroundColor: '#D9CEAD' }]} 
        onPress={() => Alert.alert('Recordatorios', 'Entregar tarea de React Native')}
      >
        <Text style={[styles.textoBoton, { color: '#0D0126' }]}>Recordatorios</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4f4072',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F2E1AE',
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 16,
    color: '#D9CEAD',
    marginBottom: 30,
  },
  boton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});