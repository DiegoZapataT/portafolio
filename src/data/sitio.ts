// Vercel entrega el dominio al publicar. Si compras uno propio, se actualiza solo
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const urlSitio = dominio ? `https://${dominio}` : "http://localhost:3000";