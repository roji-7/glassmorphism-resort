// WhatsApp booking utility
const WHATSAPP_NUMBER = '918848205428';

export const getWhatsAppLink = (message?: string): string => {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
};

export const getBookingMessage = (
  roomType?: string,
  checkIn?: string,
  checkOut?: string,
  guests?: number
): string => {
  let message = 'Hello Azure Haven Resort!\n\nI would like to make a booking inquiry.';
  
  if (roomType) {
    message += `\n\nRoom Type: ${roomType}`;
  }
  if (checkIn && checkOut) {
    message += `\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}`;
  }
  if (guests) {
    message += `\nGuests: ${guests}`;
  }
  
  message += '\n\nPlease provide availability and pricing. Thank you!';
  
  return message;
};

export const openWhatsApp = (message?: string): void => {
  const link = getWhatsAppLink(message);
  window.open(link, '_blank', 'noopener,noreferrer');
};
