/**
 * Square Checkout Integration
 * Handles payment processing for The Cracked Grain / The Nurserie
 * 
 * Uses Square Web Payments SDK for card tokenization
 * Server-side payment creation via Square Payments API
 */

// ============================================
// TYPES
// ============================================

export interface SquareConfig {
  applicationId: string;
  locationId: string;
  accessToken: string;
  environment: 'sandbox' | 'production';
}

export interface PaymentRequest {
  sourceId: string; // Card token from Web Payments SDK
  amount: number; // Amount in cents
  currency?: string;
  orderId?: string;
  customerId?: string;
  note?: string;
  referenceId?: string;
  billingAddress?: BillingAddress;
  shippingAddress?: ShippingAddress;
}

export interface BillingAddress {
  firstName?: string;
  lastName?: string;
  addressLine1?: string;
  addressLine2?: string;
  locality?: string; // City
  administrativeDistrictLevel1?: string; // State
  postalCode?: string;
  country?: string;
}

export interface ShippingAddress extends BillingAddress {
  recipientName?: string;
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  orderId?: string;
  receiptUrl?: string;
  status?: string;
  error?: string;
  errorCode?: string;
}

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number; // In cents
  sku?: string;
  imageUrl?: string;
}

export interface CheckoutSession {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  customerEmail?: string;
  shippingAddress?: ShippingAddress;
}

// ============================================
// SQUARE WEB PAYMENTS SDK HELPER (Client-Side)
// ============================================

/**
 * Initialize Square Web Payments SDK
 * Call this in useEffect on checkout page
 */
export async function initializeSquarePayments(
  applicationId: string,
  locationId: string
): Promise<any> {
  // Load Square SDK if not already loaded
  if (!window.Square) {
    await loadSquareScript();
  }

  const payments = window.Square.payments(applicationId, locationId);
  return payments;
}

/**
 * Load Square Web Payments SDK script
 */
function loadSquareScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Square) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://sandbox.web.squarecdn.com/v1/square.js'; // Use production URL in prod
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Square SDK'));
    document.head.appendChild(script);
  });
}

/**
 * Create card payment form
 */
export async function createCardForm(
  payments: any,
  containerId: string
): Promise<any> {
  const card = await payments.card();
  await card.attach(`#${containerId}`);
  return card;
}

/**
 * Create Apple Pay button (if supported)
 */
export async function createApplePayButton(
  payments: any,
  containerId: string,
  paymentRequest: any
): Promise<any | null> {
  try {
    const applePay = await payments.applePay(paymentRequest);
    if (applePay) {
      await applePay.attach(`#${containerId}`);
      return applePay;
    }
  } catch (e) {
    console.log('Apple Pay not available');
  }
  return null;
}

/**
 * Create Google Pay button (if supported)
 */
export async function createGooglePayButton(
  payments: any,
  containerId: string,
  paymentRequest: any
): Promise<any | null> {
  try {
    const googlePay = await payments.googlePay(paymentRequest);
    if (googlePay) {
      await googlePay.attach(`#${containerId}`);
      return googlePay;
    }
  } catch (e) {
    console.log('Google Pay not available');
  }
  return null;
}

/**
 * Tokenize card for payment
 */
export async function tokenizeCard(card: any): Promise<{ token: string | null; errors: any[] }> {
  const result = await card.tokenize();
  
  if (result.status === 'OK') {
    return { token: result.token, errors: [] };
  }
  
  return { token: null, errors: result.errors || [{ message: 'Tokenization failed' }] };
}

// ============================================
// SERVER-SIDE PAYMENT PROCESSING
// ============================================

/**
 * Process payment on server
 * Call this from Next.js API route
 */
export async function processPayment(
  request: PaymentRequest,
  config?: Partial<SquareConfig>
): Promise<PaymentResult> {
  const accessToken = config?.accessToken || process.env.SQUARE_ACCESS_TOKEN;
  const locationId = config?.locationId || process.env.SQUARE_LOCATION_ID;
  const environment = config?.environment || process.env.SQUARE_ENVIRONMENT || 'production';
  
  const baseUrl = environment === 'sandbox'
    ? 'https://connect.squareupsandbox.com'
    : 'https://connect.squareup.com';

  try {
    const response = await fetch(`${baseUrl}/v2/payments`, {
      method: 'POST',
      headers: {
        'Square-Version': '2024-01-18',
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        source_id: request.sourceId,
        idempotency_key: crypto.randomUUID(),
        amount_money: {
          amount: request.amount,
          currency: request.currency || 'USD',
        },
        location_id: locationId,
        reference_id: request.referenceId,
        note: request.note,
        buyer_email_address: request.customerId,
        billing_address: request.billingAddress ? {
          first_name: request.billingAddress.firstName,
          last_name: request.billingAddress.lastName,
          address_line_1: request.billingAddress.addressLine1,
          address_line_2: request.billingAddress.addressLine2,
          locality: request.billingAddress.locality,
          administrative_district_level_1: request.billingAddress.administrativeDistrictLevel1,
          postal_code: request.billingAddress.postalCode,
          country: request.billingAddress.country || 'US',
        } : undefined,
        shipping_address: request.shippingAddress ? {
          first_name: request.shippingAddress.firstName,
          last_name: request.shippingAddress.lastName,
          address_line_1: request.shippingAddress.addressLine1,
          address_line_2: request.shippingAddress.addressLine2,
          locality: request.shippingAddress.locality,
          administrative_district_level_1: request.shippingAddress.administrativeDistrictLevel1,
          postal_code: request.shippingAddress.postalCode,
          country: request.shippingAddress.country || 'US',
        } : undefined,
      }),
    });

    const data = await response.json();

    if (data.payment) {
      return {
        success: true,
        paymentId: data.payment.id,
        orderId: data.payment.order_id,
        receiptUrl: data.payment.receipt_url,
        status: data.payment.status,
      };
    }

    // Handle errors
    const error = data.errors?.[0];
    return {
      success: false,
      error: error?.detail || 'Payment failed',
      errorCode: error?.code,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Network error',
    };
  }
}

/**
 * Create Square Order (for itemized receipts)
 */
export async function createSquareOrder(
  session: CheckoutSession,
  config?: Partial<SquareConfig>
): Promise<{ orderId: string | null; error?: string }> {
  const accessToken = config?.accessToken || process.env.SQUARE_ACCESS_TOKEN;
  const locationId = config?.locationId || process.env.SQUARE_LOCATION_ID;
  const environment = config?.environment || process.env.SQUARE_ENVIRONMENT || 'production';
  
  const baseUrl = environment === 'sandbox'
    ? 'https://connect.squareupsandbox.com'
    : 'https://connect.squareup.com';

  try {
    const response = await fetch(`${baseUrl}/v2/orders`, {
      method: 'POST',
      headers: {
        'Square-Version': '2024-01-18',
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        idempotency_key: crypto.randomUUID(),
        order: {
          location_id: locationId,
          line_items: session.items.map(item => ({
            name: item.name,
            quantity: String(item.quantity),
            base_price_money: {
              amount: item.price,
              currency: 'USD',
            },
            note: item.sku,
          })),
          taxes: session.tax > 0 ? [{
            name: 'Sales Tax',
            percentage: String((session.tax / session.subtotal) * 100),
            scope: 'ORDER',
          }] : undefined,
          fulfillments: session.shippingAddress ? [{
            type: 'SHIPMENT',
            state: 'PROPOSED',
            shipment_details: {
              recipient: {
                display_name: session.shippingAddress.recipientName,
                email_address: session.customerEmail,
                address: {
                  address_line_1: session.shippingAddress.addressLine1,
                  address_line_2: session.shippingAddress.addressLine2,
                  locality: session.shippingAddress.locality,
                  administrative_district_level_1: session.shippingAddress.administrativeDistrictLevel1,
                  postal_code: session.shippingAddress.postalCode,
                  country: session.shippingAddress.country || 'US',
                },
              },
            },
          }] : undefined,
        },
      }),
    });

    const data = await response.json();

    if (data.order) {
      return { orderId: data.order.id };
    }

    return { orderId: null, error: data.errors?.[0]?.detail || 'Failed to create order' };
  } catch (error: any) {
    return { orderId: null, error: error.message };
  }
}

// ============================================
// TAX CALCULATION
// ============================================

export interface TaxRate {
  state: string;
  rate: number; // Decimal (0.065 = 6.5%)
  name: string;
}

// Arkansas tax rates (simplified - actual rates vary by county)
export const TAX_RATES: Record<string, TaxRate> = {
  AR: { state: 'AR', rate: 0.065, name: 'Arkansas Sales Tax' },
  // Add more states as needed for shipping
};

/**
 * Calculate tax for order
 */
export function calculateTax(
  subtotal: number,
  state: string = 'AR'
): { tax: number; rate: number; name: string } {
  const taxRate = TAX_RATES[state] || TAX_RATES['AR'];
  const tax = Math.round(subtotal * taxRate.rate);
  
  return {
    tax,
    rate: taxRate.rate,
    name: taxRate.name,
  };
}

// ============================================
// SHIPPING CALCULATION
// ============================================

export interface ShippingOption {
  id: string;
  name: string;
  price: number; // In cents
  estimatedDays: string;
}

/**
 * Get available shipping options
 */
export function getShippingOptions(
  subtotal: number,
  weight?: number
): ShippingOption[] {
  const options: ShippingOption[] = [];

  // Free shipping over $99
  if (subtotal >= 9900) {
    options.push({
      id: 'free',
      name: 'Free Standard Shipping',
      price: 0,
      estimatedDays: '5-7 business days',
    });
  }

  // Standard shipping
  options.push({
    id: 'standard',
    name: 'Standard Shipping',
    price: subtotal >= 9900 ? 0 : 799, // $7.99
    estimatedDays: '5-7 business days',
  });

  // Expedited
  options.push({
    id: 'expedited',
    name: 'Expedited Shipping',
    price: 1499, // $14.99
    estimatedDays: '2-3 business days',
  });

  // Heavy items (grains, equipment)
  if (weight && weight > 10) {
    options.push({
      id: 'freight',
      name: 'Freight Shipping (Heavy Items)',
      price: 2999, // $29.99
      estimatedDays: '7-10 business days',
    });
  }

  // Local pickup
  options.push({
    id: 'pickup',
    name: 'Store Pickup (Bryant, AR)',
    price: 0,
    estimatedDays: 'Ready in 1-2 hours',
  });

  return options;
}

// ============================================
// RECEIPT FORMATTING
// ============================================

/**
 * Generate receipt HTML for printing
 */
export function generateReceiptHTML(
  session: CheckoutSession,
  payment: PaymentResult,
  orderNumber: string
): string {
  const formatCurrency = (cents: number) => `$${(cents / 100).toFixed(2)}`;
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Courier New', monospace;
      width: 80mm;
      margin: 0;
      padding: 10px;
      font-size: 12px;
    }
    .header {
      text-align: center;
      border-bottom: 1px dashed #000;
      padding-bottom: 10px;
      margin-bottom: 10px;
    }
    .store-name {
      font-size: 18px;
      font-weight: bold;
    }
    .items {
      margin: 10px 0;
    }
    .item {
      display: flex;
      justify-content: space-between;
      margin: 5px 0;
    }
    .totals {
      border-top: 1px dashed #000;
      padding-top: 10px;
      margin-top: 10px;
    }
    .total-line {
      display: flex;
      justify-content: space-between;
      margin: 3px 0;
    }
    .grand-total {
      font-weight: bold;
      font-size: 14px;
      border-top: 1px solid #000;
      padding-top: 5px;
      margin-top: 5px;
    }
    .footer {
      text-align: center;
      margin-top: 20px;
      font-size: 10px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="store-name">THE CRACKED GRAIN</div>
    <div>Premium Homebrew Supplies</div>
    <div>Bryant, AR</div>
    <div>thecrackedgrain.com</div>
  </div>
  
  <div>Order: ${orderNumber}</div>
  <div>Date: ${date}</div>
  
  <div class="items">
    ${session.items.map(item => `
      <div class="item">
        <span>${item.quantity}x ${item.name}</span>
        <span>${formatCurrency(item.price * item.quantity)}</span>
      </div>
    `).join('')}
  </div>
  
  <div class="totals">
    <div class="total-line">
      <span>Subtotal:</span>
      <span>${formatCurrency(session.subtotal)}</span>
    </div>
    <div class="total-line">
      <span>Tax:</span>
      <span>${formatCurrency(session.tax)}</span>
    </div>
    <div class="total-line">
      <span>Shipping:</span>
      <span>${session.shipping === 0 ? 'FREE' : formatCurrency(session.shipping)}</span>
    </div>
    <div class="total-line grand-total">
      <span>TOTAL:</span>
      <span>${formatCurrency(session.total)}</span>
    </div>
  </div>
  
  <div class="footer">
    <div>Payment ID: ${payment.paymentId}</div>
    <div>Thank you for your business!</div>
    <div>Brew Bold. 🍺</div>
  </div>
</body>
</html>
  `;
}

// ============================================
// TYPE DECLARATIONS FOR WINDOW
// ============================================

declare global {
  interface Window {
    Square: any;
  }
}
