// ─── COMPOSICIÓN DE VIDEO DE PROPIEDAD ────────────────────────────────────────
// Fase 1: Esqueleto funcional con texto animado.
// Fase 2 agregará: imágenes, transiciones, música de fondo.

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';

interface PropertyVideoProps {
  tipo_propiedad:      string;
  operacion:           string;
  ubicacion:           string;
  precio:              string;
  recamaras:           number;
  banos:               number;
  metros_construccion: string;
  descripcion:         string;
  nombre_agente:       string;
  telefono_agente:     string;
  portadaUrl:          string;
}

export const PropertyVideo: React.FC<PropertyVideoProps> = ({
  tipo_propiedad,
  operacion,
  ubicacion,
  precio,
  recamaras,
  banos,
  metros_construccion,
  descripcion,
  nombre_agente,
  telefono_agente,
  portadaUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animación de entrada del título
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 30], [40, 0], { extrapolateRight: 'clamp' });

  // Animación de entrada de specs
  const specsOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });

  // Spring para el precio
  const priceScale = spring({ frame: frame - 40, fps, config: { damping: 12, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ background: '#1E293B', fontFamily: 'sans-serif', overflow: 'hidden' }}>

      {/* Imagen de portada */}
      {portadaUrl && (
        <AbsoluteFill>
          <img
            src={portadaUrl}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
          />
        </AbsoluteFill>
      )}

      {/* Gradiente overlay */}
      <AbsoluteFill style={{
        background: 'linear-gradient(to right, rgba(15,23,42,0.95) 50%, rgba(15,23,42,0.5) 100%)',
      }} />

      {/* Contenido */}
      <AbsoluteFill style={{ padding: '60px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

        {/* Badge operación */}
        <div style={{
          background: operacion === 'venta' ? '#2563EB' : '#10B981',
          color: '#fff',
          padding: '6px 16px',
          borderRadius: 999,
          fontSize: 18,
          fontWeight: 700,
          width: 'fit-content',
          marginBottom: 20,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          EN {operacion.toUpperCase()}
        </div>

        {/* Título */}
        <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
          <h1 style={{ color: '#fff', fontSize: 64, fontWeight: 800, lineHeight: 1.1, margin: '0 0 8px' }}>
            {tipo_propiedad}
          </h1>
          <p style={{ color: '#94A3B8', fontSize: 28, margin: 0 }}>📍 {ubicacion}</p>
        </div>

        {/* Precio */}
        <div style={{
          transform: `scale(${priceScale})`,
          transformOrigin: 'left center',
          margin: '32px 0',
        }}>
          <span style={{ color: '#60A5FA', fontSize: 52, fontWeight: 700 }}>
            ${precio} MXN
          </span>
        </div>

        {/* Specs */}
        <div style={{ opacity: specsOpacity, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {[
            { icon: '🛏', label: `${recamaras} Recámaras` },
            { icon: '🚿', label: `${banos} Baños` },
            { icon: '📐', label: `${metros_construccion} m²` },
          ].map(({ icon, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderRadius: 12 }}>
              <span style={{ fontSize: 28 }}>{icon}</span>
              <span style={{ color: '#fff', fontSize: 24, fontWeight: 600 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Agente */}
        <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: '#94A3B8', fontSize: 16, margin: 0 }}>Agente:</p>
            <p style={{ color: '#fff', fontSize: 22, fontWeight: 600, margin: '4px 0 0' }}>{nombre_agente}</p>
          </div>
          <div style={{ background: '#2563EB', color: '#fff', padding: '10px 24px', borderRadius: 12, fontSize: 20, fontWeight: 600 }}>
            📞 {telefono_agente}
          </div>
        </div>

      </AbsoluteFill>
    </AbsoluteFill>
  );
};
