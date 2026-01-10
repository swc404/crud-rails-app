import { useState } from "react";
import { createUsuario } from "../services/api";

export default function UserForm({ onUserCreated }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const newUser = await createUsuario({ nombre, email, telefono });
    onUserCreated(newUser);
    setNombre("");
    setEmail("");
    setTelefono("");
  };

  return (
    <form onSubmit={submit}>
      <h2>Crear Usuario</h2>
      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <br />
      <button type="submit">Guardar</button>
    </form>
  );
}
