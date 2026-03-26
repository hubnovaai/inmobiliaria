// ─── REMOTION ROOT ────────────────────────────────────────────────────────────
import React from 'react';
import { Composition } from 'remotion';
import { PropertyVideo } from './compositions/PropertyVideo';

export const Root: React.FC = () => {
  return (
    <>
      {/* Composición principal: video de 15s a 30fps = 450 frames */}
      <Composition
        id="PropertyVideo"
        component={PropertyVideo}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          tipo_propiedad:      'Casa',
          operacion:           'venta',
          ubicacion:           'Polanco, CDMX',
          precio:              '3,500,000',
          recamaras:           3,
          banos:               2,
          metros_construccion: '180',
          descripcion:         'Hermosa casa en zona exclusiva.',
          nombre_agente:       'Agente ListaPro',
          telefono_agente:     '+52 55 1234 5678',
          portadaUrl:          '',
        }}
      />
    </>
  );
};
