import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',              // Обязательно: включить статический экспорт
  basePath: '/sumineww',  // Замените на имя репозитория GitHub
  trailingSlash: true,           // Избежать 404 при обновлении страницы
  images: {
    unoptimized: true,           // Обязательно: GitHub Pages не поддерживает оптимизацию изображений Next.js
  },
};

export default nextConfig;