import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Título de la pantalla */}
      <Text style={styles.titulo}>Mi agenda</Text>

      {/* Nombre del estudiante */}
      <Text style={styles.subtitulo}>Estudiante: Viviana Cajas</Text>

      {/* Botón 1: Clases */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Clases"
          color="#73273B"
          onPress={() => alert('Clases: Programación Móvil (08:00 AM) y Base de Datos (10:00 AM).')} 
        />
      </View>

      {/* Botón 2: Actividades */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Actividades"
          color="#829F8B"
          onPress={() => alert('Actividades: Repaso de React Native a las 15:00 y Ejercicio a las 17:00.')} 
        />
      </View>

      {/* Botón 3: Recordatorios */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Recordatorios"
          color="#587370"
          onPress={() => alert('Recordatorios: Subir la Versión 6 a GitHub antes de medianoche.')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d6c9b0', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#73273B', 
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#587370', 
    marginBottom: 30,
    textAlign: 'center',
  },
  contenedorBoton: {
    width: '100%',
    maxWidth: 300,
    marginBottom: 15,
  },
});