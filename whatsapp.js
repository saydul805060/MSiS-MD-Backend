export const sessions = new Map();

export function getWhatsAppStatus() {
  return {
    connected: false,
    message: "WhatsApp pairing is not configured yet"
  };
}
