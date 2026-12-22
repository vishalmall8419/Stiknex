import { proxyToOrigin } from './_proxy.js';

export const onRequest = async (context) => {
  try {
    const res = await proxyToOrigin(context);
    if (res.ok) return res;
  } catch { /* fall back to static dist/sitemap.xml */ }
  return context.next();
};
