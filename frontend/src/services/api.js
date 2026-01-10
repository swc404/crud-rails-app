const API_URL = "http://localhost:3000";

// Obtener usuarios
export async function getUsuarios() {
  const res = await fetch(`${API_URL}/usuarios`);
  return res.json();
}

// Crear usuario
export async function createUsuario(usuario) {
  const res = await fetch(`${API_URL}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario }), // Rails lo espera así
  });

  return res.json();
}

// Eliminar usuario
export async function deleteUsuario(id) {
  await fetch(`${API_URL}/usuarios/${id}`, {
    method: "DELETE",
  });
}

// Actualizar usuario
export async function updateUsuario(id, usuario) {
  const res = await fetch(`${API_URL}/usuarios/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario }),
  });

  return res.json();
}
