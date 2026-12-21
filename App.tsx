import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.texto}>Nombre: Viviana Cajas</Text>
        <Text style={styles.texto}>Curso: Segundo BGU</Text>
        <Text style={styles.texto}>Especialidad: Desarrollo de Software</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#969982', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    backgroundColor: '#EDC2BB', 
    padding: 24,
    borderRadius: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: '#969982', 
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dcf1ab', 
    marginBottom: 16,
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
    color: '#223E47', 
    marginBottom: 8,
  },
});