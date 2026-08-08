import React from 'react';

const Loading = ({ label = 'Cargando...' }) => (
  <div className="flex min-h-[40vh] flex-col items-center justify-center gap-5" role="status">
    <span
      className="h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-cobalt"
      aria-hidden="true"
    />
    <p className="font-mono text-sm uppercase tracking-widest text-fg-muted">{label}</p>
    <span className="sr-only">{label}</span>
  </div>
);

export default Loading;
