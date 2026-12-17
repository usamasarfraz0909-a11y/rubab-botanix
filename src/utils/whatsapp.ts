import { siteConfig } from '../data/siteConfig';
import type { WeightOption } from '../data/products';

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function getDiscountPercentage(
  originalPrice?: number | null,
  sellingPrice?: number | null
): number | null {
  if (!originalPrice || !sellingPrice || originalPrice <= sellingPrice) {
    return null;
  }
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

export function buildWhatsAppUrl(message: string): string {
  return `${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderMessage(params: {
  productName: string;
  weight: WeightOption;
  quantity: number;
  unitPrice: number;
}): string {
  const total = params.unitPrice * params.quantity;
  return [
    'Assalamu Alaikum! 🌿',
    "I'd like to place an order from Rubab Botanix.",
    `Product: ${params.productName}`,
    `Weight: ${params.weight}`,
    `Quantity: ${params.quantity}`,
    `Price per bar: ${formatPKR(params.unitPrice)}`,
    `Total: ${formatPKR(total)}`,
    'Please guide me regarding availability and delivery.',
    'Thank you!',
  ].join('\n');
}

export function buildContactFormMessage(params: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): string {
  return [
    siteConfig.contact.welcomeMessage,
    '',
    '--- Contact Enquiry Details ---',
    `Full Name: ${params.fullName.trim()}`,
    `Email Address: ${params.email.trim()}`,
    `Phone Number: ${params.phone.trim()}`,
    `Subject: ${params.subject.trim()}`,
    `Message: ${params.message.trim()}`,
  ].join('\n');
}
