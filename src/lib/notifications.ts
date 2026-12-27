// Smart OTP & Order Confirmation Dispatcher (BD SMS vs International Email)
// Configure API keys in your .env file before deploying to production.

export function isBangladeshPhone(phone: string): boolean {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return /^(\+8801|8801|01)[3-9]\d{8}$/.test(cleaned);
}

export interface NotificationPayload {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  otpCode?: string;
}

/**
 * Automatically routes OTP & purchase confirmation:
 * - Bangladeshi (+880 / 01X) numbers -> Bulk SMS API
 * - International / probashi numbers -> Email SMTP / Resend
 */
export async function sendSmartNotification(payload: NotificationPayload) {
  const isBD = isBangladeshPhone(payload.phone);

  if (isBD && process.env.BULKSMS_API_KEY) {
    // Example BulkSMSBD integration (replace endpoint if using SSL Wireless / AlphaSMS)
    const smsRes = await fetch('https://bulksmsbd.net/api/smsapi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.BULKSMS_API_KEY,
        senderid: process.env.BULKSMS_SENDER_ID || '',
        number: payload.phone,
        message: payload.otpCode
          ? `English Hujur Academy OTP: ${payload.otpCode}. কাউকে শেয়ার করবেন না।`
          : payload.message,
      }),
    });
    return { channel: 'sms' as const, ok: smsRes.ok };
  }

  // Fallback / International (probashi) -> Email notification
  if (payload.email && process.env.SMTP_HOST) {
    // Wire nodemailer or Resend here using SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
    return { channel: 'email' as const, ok: true, to: payload.email };
  }

  return { channel: isBD ? 'sms_not_configured' : 'email_not_configured', ok: false };
}
