/**
 * Servicios de API para el Frontend de Ramírez Sandi
 * Conecta con el Backend en el puerto 3000 (proxy configurado en Vite)
 */

export const getProperties = async () => {
  try {
    const response = await fetch('/api/propiedad/lista');
    if (!response.ok) throw new Error('Error al obtener propiedades');
    return await response.json();
  } catch (error) {
    console.error('Error in getProperties:', error);
    return [];
  }
};

export const getPropertyDetail = async (id: string) => {
  try {
    const response = await fetch(`/api/propiedad/detalle/${id}`);
    if (!response.ok) throw new Error('Error al obtener detalle');
    return await response.json();
  } catch (error) {
    console.error('Error in getPropertyDetail:', error);
    return null;
  }
};

export const processProperty = async (formData: FormData) => {
  try {
    const response = await fetch('/api/propiedad/procesar', {
      method: 'POST',
      body: formData,
    });
    return await response.json();
  } catch (error) {
    console.error('Error in processProperty:', error);
    return { success: false, message: 'Falla de conexión con el servidor' };
  }
};

export const getPropertyPDF = (id: string) => {
  window.open(`/api/propiedad/pdf/${id}`, '_blank');
};

// ─── Admin: Usuarios ───────────────────────────────────────────────
export const getUsers = async () => {
  try {
    const res = await fetch('/api/admin/users');
    const data = await res.json();
    return data.users || [];
  } catch { return []; }
};

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'agent';
  phone?: string;
}

export const createUser = async (payload: CreateUserPayload) => {
  const res = await fetch('/api/admin/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return await res.json();
};
