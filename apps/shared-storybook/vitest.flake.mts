import { mergeConfig } from 'vitest/config';
import { parseAst } from 'vite';
import { writeFileSync, appendFileSync } from 'node:fs';
import base from './vitest.config.mts';
const out = process.env.FLAKE_OUT;
const recorder = {
  name: 'recorder',
  enforce: 'pre',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const chunks = [];
      const write = res.write.bind(res), end = res.end.bind(res);
      const add = (c, e) => { if (c && typeof c !== 'function') chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c, typeof e === 'string' ? e : 'utf8')); };
      res.write = (c, ...a) => { add(c, a[0]); return write(c, ...a); };
      res.end = (c, ...a) => {
        add(c, a[0]);
        const type = String(res.getHeader('content-type') ?? '');
        const body = Buffer.concat(chunks);
        let state = 'ok';
        if (type.includes('javascript') && res.statusCode === 200) {
          try { parseAst(body.toString('utf8')); } catch (error) { state = 'BAD ' + error.message.split('\n')[0]; writeFileSync(`${out}.bad.${Date.now()}.js`, `// ${req.url}\n${body}`); }
        }
        appendFileSync(`${out}.log`, `${state} ${res.statusCode} ${body.length} ${res.getHeader('content-length') ?? '-'} ${req.url}\n`);
        return end(c, ...a);
      };
      res.on('close', () => { if (!res.writableFinished) appendFileSync(`${out}.log`, `ABORTED ${res.statusCode} ${req.url}\n`); });
      next();
    });
  },
};
export default mergeConfig(base, { plugins: [recorder] });
