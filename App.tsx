import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Nombre real de la institución */}
      <Text style={styles.institucion}>Unidad Educativa Técnico Salesiano</Text>
      
      {/* Mensaje de bienvenida */}
      <Text style={styles.bienvenida}>¡Bienvenidos a nuestra comunidad educativa!</Text>

      {/* Botón 1: Oferta académica */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Oferta académica"
          color="#8F6B3E"
          onPress={() => alert('Oferta académica UETS: Bachillerato Técnico, Bachillerato General Unificado y Especialidades.')} 
        />
      </View>

      {/* Botón 2: Horarios */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Horarios"
          color="#7E846B"
          onPress={() => alert('Horarios UETS: Jornada Matutina y Vespertina | Atención: 07:00 a 15:00.')} 
        />
      </View>

      {/* Botón 3: Contacto con los datos exactos de tu imagen */}
      <View style={styles.contenedorBoton}>
        <Button 
          title="Contacto"
          color="#BFA17A"
          onPress={() => alert('Contacto UETS:\n Dirección: Av. Don Bosco y Felipe II, Cuenca, Ecuador\n Teléfonos: (07) 2814-274 / (07) 2882-606\n✉️ Email: uets@uets.edu.ec')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1e4c9', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  institucion: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6F4F2A', 
    marginBottom: 8,
    textAlign: 'center',
  },
  bienvenida: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7E846B', 
    marginBottom: 30,
    textAlign: 'center',
  },
  contenedorBoton: {
    width: '100%',
    maxWidth: 300,
    marginBottom: 15,
  },
});