/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'localhost',
      'thumbs.dreamstime.com',
      'miro.medium.com',
      'images.unsplash.com',
      'upload.wikimedia.org',
      'cdn.pixabay.com',
      'www.imagile.fr',
      'dz2cdn1.dzone.com',
      'cdn.svgporn.com',
      'user-images.githubusercontent.com',
      'images.are.na',
      'nodejs.org',
      'github.githubassets.com',
      'www.vectorlogo.zone',
      'ghchart.rshah.org'
    ],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/files/',
          outputPath: 'static/files/',
        },
      },
    });
    return config;
  },
}

module.exports = nextConfig
