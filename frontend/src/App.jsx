import { useEffect, useState } from "react";
import CreateUser from "./components/CreateUser";
import UserList from "./components/UserList";
import NavBar from "./components/NavBar";
import { getUsuarios } from "./services/api";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  // Cargar usuarios desde el backend
  const cargarUsuarios = async () => {
    const data = await getUsuarios();
    setUsuarios(data);
  };

  // Se ejecuta al iniciar la app
  useEffect(() => {
    cargarUsuarios();
  }, []);

  return (
    <>
      {/* Barra de navegacion */}
      <NavBar />

      {/* Formulario para crear */}
      <CreateUser onUserCreated={cargarUsuarios} />

      <hr />

      {/* Lista de usuarios */}
      <UserList usuarios={usuarios} onUserDeleted={cargarUsuarios} />
    </>
  );
}

export default App;
