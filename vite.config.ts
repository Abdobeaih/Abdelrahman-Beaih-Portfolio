import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// vite preview serves HTML without a charset in the Content-Type header
function previewCharset(): Plugin {
  return {
    name: 'preview-charset',
    configurePreviewServer(server) {
      server.middlewares.use((_req, res, next) => {
        const original = res.setHeader.bind(res);
        res.setHeader = ((name: string, value: number | string | readonly string[]) => {
          if (
            name.toLowerCase() === 'content-type' &&
            typeof value === 'string' &&
            value.toLowerCase().startsWith('text/html') &&
            !value.toLowerCase().includes('charset')
          ) {
            return original(name, `${value}; charset=utf-8`);
          }
          return original(name, value);
        }) as typeof res.setHeader;
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), previewCharset()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    // three + fibre + drei live in their own lazily-fetched vendor chunks
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
