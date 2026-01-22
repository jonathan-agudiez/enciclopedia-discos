import "./discos.css";

const MensajesError = ({ mensajes }) => {
  if (!mensajes || mensajes.length === 0) {
    return null;
  }

  return (
    <div id="mensajeErrores" className="mensaje-errores activo">
      <h3>Errores en el formulario:</h3>
      <ul>
        {mensajes.map((texto, indice) => (
          <li key={indice}>{texto}</li>
        ))}
      </ul>
    </div>
  );
};

export default MensajesError;
