import { deleteUsuario } from "../services/api";

export default function UserList({ usuarios, onUserDeleted }) {

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

    await deleteUsuario(id);
    onUserDeleted(); // refresca la lista desde App
  };

  return (
    <div className="user-table">
      <h2>Usuarios Registrados</h2>

      {usuarios.length === 0 ? (
        <p>No hay usuarios todavía.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Fecha Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombre}</td>
                <td>{u.email || "—"}</td>
                <td>{u.telefono || "—"}</td>
                <td>{u.created_at?.split("T")[0]}</td>
                <td>
                  <button onClick={() => handleDelete(u.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
