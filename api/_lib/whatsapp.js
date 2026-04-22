// Send OTP via Interakt WhatsApp Business API
// Docs: https://developer.interakt.ai/

const INTERAKT_API_KEY = process.env.INTERAKT_API_KEY;
const INTERAKT_OTP_TEMPLATE = process.env.INTERAKT_OTP_TEMPLATE || 'otp_verification';

export async function sendWhatsAppOtp(phone, otp) {
  // If no API key configured, skip WhatsApp and return false
  if (!INTERAKT_API_KEY) {
    console.log('INTERAKT_API_KEY not set — skipping WhatsApp OTP');
    return false;
  }

  try {
    const response = await fetch('https://api.interakt.ai/v1/public/message/', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${INTERAKT_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        countryCode: '+91',
        phoneNumber: phone,
        callbackData: 'otp_callback',
        type: 'Template',
        template: {
          name: INTERAKT_OTP_TEMPLATE,
          languageCode: 'en',
          bodyValues: [otp],
        },
      }),
    });

    const data = await response.json();

    if (response.ok && data.result) {
      console.log(`WhatsApp OTP sent to ${phone}`);
      return true;
    } else {
      console.error('Interakt API error:', data);
      return false;
    }
  } catch (err) {
    console.error('WhatsApp OTP send failed:', err.message);
    return false;
  }
}
