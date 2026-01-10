import { useState } from "react";

function CreateUser() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });

  // Detecta cambios en los inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Acción al enviar el formulario
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ usuario: formData }),
    });

    if (!response.ok) {
      throw new Error("Error al crear usuario");
    }

    const data = await response.json();
    console.log("Usuario creado:", data);
    alert("Usuario creado exitosamente");

    setFormData({ nombre: "", email: "", telefono: "" });

  } catch (error) {
    console.error(error);
    alert("Hubo un error al guardar el usuario");
  }
};


  return (
  <div className="user-form">
    <h2>Crear Usuario</h2>

    <form onSubmit={handleSubmit} className="form-grid">
      <label>Nombre:</label>
      <input
        type="text"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
      />

      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Teléfono:</label>
      <input
        type="text"
        name="telefono"
        value={formData.telefono}
        onChange={handleChange}
        required
      />

      <div className="form-actions">
        <button type="submit">Guardar</button>
      </div>
    </form>
  </div>
);

}

export default CreateUser;
