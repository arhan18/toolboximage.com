// Organization schema with contactPoint and address for agent discoverability

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ToolBox Image',
  description: '22 free, privacy-first browser-based image tools for compression, conversion, resizing, and advanced editing.',
  url: 'https://toolboximage.com',
  logo: 'https://toolboximage.com/og-image.png',
  sameAs: [
    'https://github.com/arhan18/toolboximage.com',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Support',
    email: 'toolboximageofficial@gmail.com',
    url: 'https://toolboximage.com/contact/',
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
    addressRegion: 'India',
  },
  foundingDate: '2026-07-01',
  knowsAbout: [
    'Image Compression',
    'Image Conversion',
    'Image Editing',
    'Privacy-first Tools',
    'Browser-based Processing',
  ],
  // Service offerings
  potentialAction: [
    {
      '@type': 'UseAction',
      object: 'Image Compression Service',
      result: 'Compressed Image File',
    },
    {
      '@type': 'UseAction',
      object: 'Format Converter',
      result: 'Converted Image',
    },
    {
      '@type': 'UseAction',
      object: 'Background Remover',
      result: 'Image with Transparent Background',
    },
  ],
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ToolBox Image',
  url: 'https://toolboximage.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://toolboximage.com/?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};
