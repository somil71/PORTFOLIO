export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  source: string;
}

export const projectMedia: Record<string, ProjectMedia[]> = {
  needle: [
    {
      src: '/portfolio/needle-search.webp',
      alt: 'Needle local search returning its reciprocal rank fusion function',
      caption:
        'Local search capture, 1 December 2026. Existing index of 52 files and 462 chunks, using hash-projection vectors.',
      source: '/portfolio/evidence/needle-fusion.txt',
    },
  ],
  cancerfusion: [
    {
      src: '/portfolio/cancerfusion-interface.webp',
      alt: 'CancerFusion research interface showing the four-input architecture and evaluated evidence',
      caption:
        'Local React build. The interface describes the four-input prototype alongside the evaluated clinical/RNA studies.',
      source: 'https://github.com/somil71/ONCOLOGY-PLATFORM/tree/main/web',
    },
  ],
  momentum: [
    {
      src: '/portfolio/momentum-interface.webp',
      alt: 'Momentum festival homepage with event dates and registration navigation',
      caption: 'Homepage captured from the local festival application.',
      source: 'https://github.com/somil71/momentum',
    },
  ],
  'phishguard-ai': [
    {
      src: '/portfolio/phishguard-interface.webp',
      alt: 'PhishGuard URL scanner frontend with an address field',
      caption:
        'Local frontend capture. The model backend was disconnected during this capture.',
      source: 'https://github.com/somil71/PhishGuard-AI',
    },
  ],
  tessera: [
    {
      src: '/portfolio/tessera-raster.webp',
      alt: 'Coastline and fields in a Sentinel-2 input raster used in Tessera',
      caption:
        'Display-stretched RGB composite of the actual 1,088 × 1,088 Sentinel-2 input crop. Scene acquired 28 March 2025.',
      source:
        'https://github.com/somil71/Tessera/blob/main/docs/real-sentinel-trial.md',
    },
  ],
  echoes: [
    {
      src: '/portfolio/echoes.webp',
      alt: 'Sunlit library environment with stone arches',
      caption: 'Sunlit library. A Blender environment study in progress.',
      source: '/portfolio/echoes.webp',
    },
    {
      src: '/portfolio/echoes-castle.webp',
      alt: 'Exterior architecture of the modular castle environment',
      caption: 'Castle exterior. A modular architecture study in progress.',
      source: '/portfolio/echoes-castle.webp',
    },
  ],
};

export const liveProjects: Record<string, string> = {
  needle: 'https://needle-4kdk.onrender.com/',
};
