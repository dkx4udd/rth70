const http = require('http');

// Resend-sleutel staat buiten de webroot (niet in git)
process.loadEnvFile('/home/renetheuns/.rth70-contact.env');
const API_KEY = process.env.RESEND_API_KEY;
const TO      = 'slamin@gmail.com';

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://rth70.nl');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  if (req.method === 'POST' && req.url === '/api/contact') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', async () => {
      try {
        const { name, email, message } = JSON.parse(body);
        if (!name || !email || !message) throw new Error('missing fields');

        const r = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'RTH70 <noreply@pandadmin.nl>',
            to: TO,
            subject: `RTH70 contact: ${name}`,
            html: `<p><b>Naam:</b> ${escHtml(name)}</p>
                   <p><b>Email:</b> ${escHtml(email)}</p>
                   <p><b>Bericht:</b><br>${escHtml(message).replace(/\n/g,'<br>')}</p>`,
          }),
        });

        if (r.ok) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } else {
          const err = await r.text();
          console.error('Resend error:', err);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'mail failed' }));
        }
      } catch (e) {
        console.error(e);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  res.writeHead(404); res.end();
});

server.listen(3003, '127.0.0.1', () => console.log('rth70 contact-server :3003'));
