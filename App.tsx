import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>EDUAPP</Text>
      <Text style={styles.subtitulo}>Menú principal</Text>

      <View style={styles.contenedorBoton}>
        <Button 
          title="Mis cursos"
          color="#729DA6"
          onPress={() => alert('Cursos: Aquí estarán tus cursos')} 
        />
      </View>

      <View style={styles.contenedorBoton}>
        <Button 
          title="Tareas"
          color="#A8A287"
          onPress={() => alert('Tareas: Aquí estarán tus tareas')} 
        />
      </View>

      <View style={styles.contenedorBoton}>
        <Button 
          title="Perfil"
          color="#8cacb3"
          onPress={() => alert('Perfil: Aquí estará tu perfil')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9cfb8', // Fondo crema beige cálido
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#97b8be', // Azul verdoso
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#735645', // Gris oliva neutro
    marginBottom: 30,
    textAlign: 'center',
  },
  contenedorBoton: {
    width: '100%',
    maxWidth: 300,
    marginBottom: 15,
  },
});