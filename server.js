import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const CART = 1000;
const coupons = {
  SAVE20: { off: 200 },
  DIWALI24: { off: 300, expired: '5 November' },
  BIG500: { off: 500, minimum: 2000 },
  WELCOME: { off: 100, used: true },
};
const rupees = (n) => '₹' + n.toLocaleString('en-IN');

function check(code) {
  if (!code) return { ok: false, message: 'Enter a code first' };
  const c = coupons[code];
  if (!c) return { ok: false, message: 'Code not found' };
  if (c.expired) return { ok: false, message: `Expired on ${c.expired}` };
  if (c.used) return { ok: false, message: 'Already used' };
  if (c.minimum > CART) {
    const more = rupees(c.minimum - CART);
    return { ok: false, message: `Add ${more} more to your cart to use ${code}` };
  }
  return { ok: true, message: `You saved ${rupees(c.off)}`, total: CART - c.off };
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/coupon') {
    res.setHeader('content-type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify(check(url.searchParams.get('code'))));
  }
  if (url.pathname !== '/') return res.writeHead(404).end();
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end(await readFile(new URL('./public/index.html', import.meta.url)));
}).listen(4173, () => console.log('http://localhost:4173'));
