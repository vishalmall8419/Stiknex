import { proxyToOrigin } from '../_proxy.js';

export const onRequest = async (context) => {
  const url = new URL(context.request.url);
  const slug = url.pathname.replace(/^\/blog\/?/, '').replace(/\/$/, '');
  if (slug) {
    try {
      const res = await proxyToOrigin(context);
      if (res.ok) return res;
    } catch { /* fall back to SPA */ }
  }
  return context.env.ASSETS.fetch(new URL('/index.html', url.origin));
};
