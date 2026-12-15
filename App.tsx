import React from "react";

function App() {
  const handleOferta = () => {
    alert("Aquí puedes consultar la oferta académica disponible.");
  };

  const handleHorarios = () => {
    alert("Consulta los horarios de clases y atención.");
  };

  const handleContacto = () => {
    alert("Información de contacto de la institución.");
  };

  return (
    <div style={{ 
      textAlign: "center", 
      marginTop: "50px", 
      fontFamily: "Arial" 
    }}>
      <h1>Institución Educativa Ejemplo</h1>
      <h2>¡Bienvenido a nuestra plataforma!</h2>

      <div style={{ marginTop: "40px" }}>
        <button 
          onClick={handleOferta}
          style={{ padding: "10px 20px", margin: "10px", fontSize: "16px" }}
        >
          Oferta Académica
        </button>

        <button 
          onClick={handleHorarios}
          style={{ padding: "10px 20px", margin: "10px", fontSize: "16px" }}
        >
          Horarios
        </button>

        <button 
          onClick={handleContacto}
          style={{ padding: "10px 20px", margin: "10px", fontSize: "16px" }}
        >
          Contacto
        </button>
      </div>
    </div>
  );
}

export default App;