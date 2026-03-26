-- Tabla de Usuarios (Admin y Agentes)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'agent')),
    phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Configuraciones Básicas (settings)
CREATE TABLE IF NOT EXISTS settings (
    key VARCHAR(255) PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Semilla de prueba para los dropdowns y checkboxes
INSERT INTO settings (key, value)
VALUES (
    'form_options', 
    '{"property_types": ["Casa", "Departamento", "Terreno", "Penthouse"], "amenities": ["Alberca", "Jardín", "Seguridad 24h", "Gimnasio", "Terraza", "Balcón", "Cuarto de Servicio"]}'::jsonb
) ON CONFLICT (key) DO NOTHING;

-- Índices para maximizar el rendimiento
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_settings_key ON settings(key);
