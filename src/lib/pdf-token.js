import { SignJWT, jwtVerify } from 'jose';

// PDF ডাউনলোডের জন্য স্বল্প-মেয়াদি (৫ মিনিট) সই করা টোকেন
function secret() {
  const s = process.env.PDF_SIGNING_SECRET;
  if (!s || s.length < 16) throw new Error('PDF_SIGNING_SECRET .env ফাইলে সঠিকভাবে সেট করা নেই');
  return new TextEncoder().encode(s);
}

export async function signPdfToken({ userId, pdfId }) {
  return new SignJWT({ typ: 'pdf-dl', uid: userId, pdf: pdfId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('5m')
    .sign(secret());
}

export async function verifyPdfToken(token) {
  const { payload } = await jwtVerify(token, secret());
  if (payload.typ !== 'pdf-dl') throw new Error('invalid token type');
  return payload;
}
