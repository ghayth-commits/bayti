import { SignJWT, jwtVerify } from 'jose';

const secret = () => new TextEncoder().encode(process.env.JWT_SECRET);
const expiresDays = () => Number(process.env.JWT_EXPIRES_DAYS || 30);

export async function signToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${expiresDays()}d`)
    .sign(secret());
}

export async function verifyToken(token) {
  try { const { payload } = await jwtVerify(token, secret()); return payload; } catch { return null; }
}

export const TOKEN_COOKIE = 'bayti_token';