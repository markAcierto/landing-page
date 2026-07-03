import React from 'react';

export default function MeshGradient() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020617]">
      <div className="absolute inset-0 mix-blend-mode:screen animate-mesh-move bg-[radial-gradient(at_0%_0%,#4C1D95_0%,transparent_50%),radial-gradient(at_100%_0%,#0891B2_0%,transparent_50%),radial-gradient(at_100%_100%,#4C1D95_0%,transparent_50%),radial-gradient(at_0%_100%,#0891B2_0%,transparent_50%)] opacity-60 blur-[60px]" />
    </div>
  );
}
