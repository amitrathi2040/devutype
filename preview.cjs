// Run with `node preview.cjs` from the repository. Only serves the game, on this computer.
const http = require('node:http');
const fs = require('node:fs');
const file = require('node:path').join(__dirname, 'Devu- learn to drive.html');
http.createServer((req, res) => {
  if (!['/', '/version'].includes(req.url)) {
    res.writeHead(404);
    return res.end();
  }
  res.setHeader('Cache-Control', 'no-store');
  try {
    const version = fs.statSync(file).mtimeMs;
    if (req.url === '/version') return res.end(String(version));
    const html = fs.readFileSync(file, 'utf8');
    res.setHeader('Content-Type', 'text/html;charset=utf-8');
    res.end(html.replace('</body>', `<script>
      setInterval(async () => {
        try {
          const response = await fetch('/version');
          if (response.ok && await response.text() !== '${version}') location.reload();
        } catch {}
      }, 1100);
    </script></body>`));
  } catch {
    res.writeHead(503);
    res.end('Game file unavailable.');
  }
}).listen(4387, '127.0.0.1', () => console.log('Devu Drive: http://127.0.0.1:4387/'));
