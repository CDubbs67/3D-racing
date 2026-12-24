import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

/**
 * Local dev API plugin so Admin Controls "Save & Publish" and "Reset Seasons & Updates"
 * persist immediately to events.json (and public/events.json + dist/events.json) with zero rate limits!
 */
function localEventsApiPlugin() {
  return {
    name: 'hp3d-local-events-api',
    configureServer(server) {
      server.middlewares.use('/api/events', (req, res) => {
        const rootFile = path.resolve(process.cwd(), 'events.json');
        const pubFile = path.resolve(process.cwd(), 'public', 'events.json');
        const distFile = path.resolve(process.cwd(), 'dist', 'events.json');

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');

        if (req.method === 'GET') {
          try {
            const raw = fs.existsSync(rootFile)
              ? fs.readFileSync(rootFile, 'utf8')
              : JSON.stringify({ overrideMonth: null, overrides: {} });
            res.statusCode = 200;
            res.end(raw);
          } catch {
            res.statusCode = 200;
            res.end(JSON.stringify({ overrideMonth: null, overrides: {} }));
          }
          return;
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 64 * 1024) req.destroy();
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const payload = {
                overrideMonth: typeof parsed.overrideMonth === 'string' ? parsed.overrideMonth : null,
                overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
                updatedAt: Date.now()
              };
              const text = JSON.stringify(payload, null, 2) + '\n';
              fs.writeFileSync(rootFile, text, 'utf8');
              if (fs.existsSync(path.dirname(pubFile))) fs.writeFileSync(pubFile, text, 'utf8');
              if (fs.existsSync(path.dirname(distFile))) fs.writeFileSync(distFile, text, 'utf8');
              res.statusCode = 200;
              res.end(text);
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, error: 'invalid_json' }));
            }
          });
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ ok: false }));
      });
    }
  };
}

export default defineConfig({
  // Use relative asset paths so the built dist/ works on GitHub Pages subpaths, itch.io, Netlify, Vercel, etc.
  base: './',
  plugins: [localEventsApiPlugin()]
});
