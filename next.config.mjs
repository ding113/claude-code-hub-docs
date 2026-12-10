import withMarkdoc from '@markdoc/next.js'
import withGitTimestamps from './src/markdoc/gitTimestamps.mjs'
import withSearch from './src/markdoc/search.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'ts', 'tsx'],

  output: 'export',

  // Cloudflare serves images directly; a static export has no image optimizer.
  images: { unoptimized: true },

  // 编译器优化
  compiler: {
    // 生产环境移除 console.log
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // 实验性优化功能
  experimental: {
    // 优化常用包的导入（tree-shaking 友好）
    optimizePackageImports: [
      'clsx',
      'schema-dts',
      '@heroicons/react',
      '@headlessui/react',
    ],
  },

  // 不生成生产环境 source maps（减小构建体积）
  productionBrowserSourceMaps: false,

  // Next.js 16 默认使用 Turbopack，显式配置以避免警告
  turbopack: {},
}

export default withGitTimestamps(
  withSearch(withMarkdoc({ schemaPath: './src/markdoc' })(nextConfig)),
)
