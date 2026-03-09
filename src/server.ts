import { createServer } from 'node:http';

// Polyfill for Mastra/Node environment issues
// @ts-ignore
if (typeof global.window === 'undefined') { global.window = global; }
// @ts-ignore
if (typeof global.self === 'undefined') { global.self = global; }
// @ts-ignore
if (typeof global.addEventListener === 'undefined') { global.addEventListener = () => {}; }
// @ts-ignore
if (typeof global.removeEventListener === 'undefined') { global.removeEventListener = () => {}; }

import { POST } from './api/vapi-webhook';

const PORT = 3000;

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'POST' && url.pathname === '/api/vapi-webhook') {
    try {
      // Buffer the body
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      const body = Buffer.concat(chunks).toString('utf-8');

      // Convert headers
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (Array.isArray(value)) {
          value.forEach(v => headers.append(key, v));
        } else if (value) {
          headers.append(key, value);
        }
      }

      // Create a standard Request object
      const standardReq = new Request(url.toString(), {
        method: 'POST',
        headers: headers,
        body: body,
      });

      // Call the handler
      const standardRes = await POST(standardReq);

      // Send the response
      res.writeHead(standardRes.status, Object.fromEntries(standardRes.headers.entries()));
      const resBody = await standardRes.text();
      res.end(resBody);
    } catch (err) {
      console.error('Server Error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal Server Error', details: String(err) }));
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
