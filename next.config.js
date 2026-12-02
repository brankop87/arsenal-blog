/** @type {import('next').NextConfig} */

// Bezbednosni HTTP headeri — salju se uz SVAKU stranicu. Ne menjaju izgled ni
// rad sajta; zatvaraju standardne rupe (clickjacking, prisila HTTPS, itd.).
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
  async redirects() {
    return [
      {
        // /api/cron/* je izuzet: Vercel cron ne prati redirect-e, pa bi 308
        // znacio da keep-alive nikad ne stigne do Brevo-a.
        source: '/:path((?!api/cron/).*)',
        has: [
          {
            type: 'host',
            value: 'cannonculture.com',
          },
        ],
        destination: 'https://www.cannonculture.com/:path*',
        permanent: true,
      },
    ]
  },
  images: {
    // Suzeno sa '**' (svi hostovi = otvoren image-proxy) na stvarno koriscen host.
    // Ako novi post koristi sliku sa drugog hosta, dodati ga ovde.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com' }
    ]
  }
}

module.exports = nextConfig
