
module.exports = {
  reactStrictMode: true,

  async redirects() {
    return [
      {
        source: '/contact/kodakara',
        destination: '/locations/thrissur',
        permanent: true,
      },
      {
        source: '/contact/erimayur',
        destination: '/locations/palakkad',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'unitytiles-upgrade.vercel.app',
          },
        ],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy-Report-Only',
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'self'",
              "form-action 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://player.vimeo.com https://*.vimeocdn.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https: wss:",
              "media-src 'self' blob: https:",
              "frame-src 'self' https://player.vimeo.com https://www.youtube.com"
            ].join('; '),
          },
        ],
      },
    ];
  },
};
