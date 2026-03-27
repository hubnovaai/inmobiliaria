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
    '{"property_types": ["Casas", "Lotes", "Finca", "Condominios Horizontal", "Condominios Vertical", "Complejos de Apartamentos", "Comercial Alquileres", "Comercial Ventas"], "operations": ["Venta", "Alquiler"], "amenities": ["Piscina", "Jardín", "Terraza", "Gimnasio", "Seguridad 24/7", "Elevador", "Cuarto de servicio", "Bodega", "Azotea", "Área de Juegos", "Permite Mascotas", "Amueblado", "Aire Acondicionado"]}'::jsonb
) ON CONFLICT (key) DO NOTHING;

-- Índices para maximizar el rendimiento
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_settings_key ON settings(key);

-- Tabla de Propiedades (Activos)
CREATE TABLE IF NOT EXISTS properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tipo_propiedad VARCHAR(100) NOT NULL,
    operacion VARCHAR(100) NOT NULL,
    idioma VARCHAR(50) DEFAULT 'Español',
    provincia VARCHAR(100),
    canton VARCHAR(100),
    distrito VARCHAR(100),
    direccion TEXT,
    precio_usd NUMERIC(15,2),
    precio_crc NUMERIC(15,2),
    currency VARCHAR(10) DEFAULT 'USD',
    habitaciones INTEGER DEFAULT 0,
    banos NUMERIC(3,1) DEFAULT 0,
    niveles INTEGER DEFAULT 1,
    parqueos INTEGER DEFAULT 0,
    area_construccion NUMERIC(15,2),
    area_terreno NUMERIC(15,2),
    has_patio BOOLEAN DEFAULT FALSE,
    has_jardin BOOLEAN DEFAULT FALSE,
    amenidades JSONB DEFAULT '[]',
    descripcion_extra TEXT,
    status VARCHAR(50) DEFAULT 'ACTIVA',
    portada_url TEXT,
    extra_photos JSONB DEFAULT '[]',
    nombre_agente VARCHAR(255),
    telefono_agente VARCHAR(50),
    email_agente VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(provincia, canton, distrito);
