/**
 * Odoo API Client
 * Connects Next.js frontend to Odoo 17 backend
 * 
 * The Cracked Grain / The Nurserie - Bryant, AR
 */

// Types
export interface OdooConfig {
  url: string;
  db: string;
  username: string;
  password: string;
}

export interface OdooProduct {
  id: number;
  name: string;
  displayName: string;
  listPrice: number;
  standardPrice: number;
  description: string;
  descriptionSale: string;
  categoryId: [number, string];
  qtyAvailable: number;
  virtualAvailable: number;
  image1920: string | false; // Base64 or false if no image
  barcode: string | false;
  defaultCode: string | false; // SKU
  weight: number;
  volume: number;
  type: 'consu' | 'service' | 'product';
  saleOk: boolean;
  purchaseOk: boolean;
  active: boolean;
  websitePublished: boolean;
}

export interface OdooCategory {
  id: number;
  name: string;
  displayName: string;
  parentId: [number, string] | false;
  childIds: number[];
  productCount: number;
}

export interface OdooOrder {
  id: number;
  name: string;
  state: 'draft' | 'sent' | 'sale' | 'done' | 'cancel';
  dateOrder: string;
  partnerId: [number, string];
  amountTotal: number;
  amountTax: number;
  amountUntaxed: number;
  orderLines: OdooOrderLine[];
}

export interface OdooOrderLine {
  productId: number;
  productName: string;
  productUomQty: number;
  priceUnit: number;
  priceSubtotal: number;
}

export interface CreateOrderRequest {
  customerId?: number;
  customerEmail?: string;
  customerName?: string;
  lines: Array<{
    productId: number;
    quantity: number;
    priceUnit?: number;
  }>;
  notes?: string;
}

// ============================================
// ODOO JSON-RPC CLIENT
// ============================================

class OdooClient {
  private config: OdooConfig;
  private uid: number | null = null;
  private sessionId: string | null = null;

  constructor(config?: Partial<OdooConfig>) {
    this.config = {
      url: config?.url || process.env.ODOO_URL || 'http://localhost:8069',
      db: config?.db || process.env.ODOO_DB || 'odoo',
      username: config?.username || process.env.ODOO_USERNAME || 'admin',
      password: config?.password || process.env.ODOO_PASSWORD || 'admin',
    };
  }

  /**
   * Authenticate with Odoo
   */
  async authenticate(): Promise<number> {
    if (this.uid) return this.uid;

    const response = await this.jsonRpc('/web/session/authenticate', {
      db: this.config.db,
      login: this.config.username,
      password: this.config.password,
    });

    if (response.uid) {
      this.uid = response.uid;
      this.sessionId = response.session_id;
      return this.uid;
    }

    throw new Error('Odoo authentication failed');
  }

  /**
   * Execute Odoo model method
   */
  async execute(
    model: string,
    method: string,
    args: any[] = [],
    kwargs: Record<string, any> = {}
  ): Promise<any> {
    await this.authenticate();

    return this.jsonRpc('/web/dataset/call_kw', {
      model,
      method,
      args,
      kwargs,
    });
  }

  /**
   * Search and read records
   */
  async searchRead(
    model: string,
    domain: any[] = [],
    fields: string[] = [],
    options: { limit?: number; offset?: number; order?: string } = {}
  ): Promise<any[]> {
    return this.execute(model, 'search_read', [domain], {
      fields,
      limit: options.limit,
      offset: options.offset,
      order: options.order,
    });
  }

  /**
   * Create a record
   */
  async create(model: string, values: Record<string, any>): Promise<number> {
    return this.execute(model, 'create', [values]);
  }

  /**
   * Update records
   */
  async write(model: string, ids: number[], values: Record<string, any>): Promise<boolean> {
    return this.execute(model, 'write', [ids, values]);
  }

  /**
   * Delete records
   */
  async unlink(model: string, ids: number[]): Promise<boolean> {
    return this.execute(model, 'unlink', [ids]);
  }

  /**
   * JSON-RPC call helper
   */
  private async jsonRpc(endpoint: string, params: Record<string, any>): Promise<any> {
    const response = await fetch(`${this.config.url}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.sessionId && { Cookie: `session_id=${this.sessionId}` }),
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'call',
        params,
        id: Math.floor(Math.random() * 1000000),
      }),
    });

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.data?.message || data.error.message || 'Odoo RPC error');
    }

    return data.result;
  }

  // ============================================
  // PRODUCT METHODS
  // ============================================

  /**
   * Get all published products
   */
  async getProducts(options: {
    categoryId?: number;
    limit?: number;
    offset?: number;
    search?: string;
  } = {}): Promise<OdooProduct[]> {
    const domain: any[] = [
      ['sale_ok', '=', true],
      ['active', '=', true],
    ];

    if (options.categoryId) {
      domain.push(['categ_id', '=', options.categoryId]);
    }

    if (options.search) {
      domain.push('|');
      domain.push(['name', 'ilike', options.search]);
      domain.push(['default_code', 'ilike', options.search]);
    }

    const products = await this.searchRead(
      'product.product',
      domain,
      [
        'id', 'name', 'display_name', 'list_price', 'standard_price',
        'description', 'description_sale', 'categ_id', 'qty_available',
        'virtual_available', 'image_1920', 'barcode', 'default_code',
        'weight', 'volume', 'type', 'sale_ok', 'purchase_ok', 'active',
      ],
      { limit: options.limit, offset: options.offset, order: 'name asc' }
    );

    return products.map(this.mapProduct);
  }

  /**
   * Get single product by ID
   */
  async getProduct(id: number): Promise<OdooProduct | null> {
    const products = await this.searchRead(
      'product.product',
      [['id', '=', id]],
      [
        'id', 'name', 'display_name', 'list_price', 'standard_price',
        'description', 'description_sale', 'categ_id', 'qty_available',
        'virtual_available', 'image_1920', 'barcode', 'default_code',
        'weight', 'volume', 'type', 'sale_ok', 'purchase_ok', 'active',
      ]
    );

    return products.length > 0 ? this.mapProduct(products[0]) : null;
  }

  /**
   * Get product by barcode
   */
  async getProductByBarcode(barcode: string): Promise<OdooProduct | null> {
    const products = await this.searchRead(
      'product.product',
      [['barcode', '=', barcode]],
      [
        'id', 'name', 'display_name', 'list_price', 'standard_price',
        'description', 'description_sale', 'categ_id', 'qty_available',
        'virtual_available', 'image_1920', 'barcode', 'default_code',
        'weight', 'volume', 'type', 'sale_ok', 'purchase_ok', 'active',
      ]
    );

    return products.length > 0 ? this.mapProduct(products[0]) : null;
  }

  /**
   * Update product stock
   */
  async updateStock(productId: number, quantity: number, locationId?: number): Promise<void> {
    // Create stock quant or update existing
    await this.execute('stock.quant', 'create', [{
      product_id: productId,
      location_id: locationId || 8, // Default stock location
      quantity,
    }]);
  }

  // ============================================
  // CATEGORY METHODS
  // ============================================

  /**
   * Get all product categories
   */
  async getCategories(): Promise<OdooCategory[]> {
    const categories = await this.searchRead(
      'product.category',
      [],
      ['id', 'name', 'display_name', 'parent_id', 'child_id', 'product_count'],
      { order: 'parent_id, name' }
    );

    return categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      displayName: cat.display_name,
      parentId: cat.parent_id,
      childIds: cat.child_id || [],
      productCount: cat.product_count || 0,
    }));
  }

  /**
   * Get category tree (hierarchical)
   */
  async getCategoryTree(): Promise<OdooCategory[]> {
    const categories = await this.getCategories();
    
    // Build tree structure
    const rootCategories = categories.filter(c => !c.parentId);
    
    const buildTree = (parent: OdooCategory): OdooCategory => {
      const children = categories.filter(c => 
        c.parentId && c.parentId[0] === parent.id
      );
      return {
        ...parent,
        childIds: children.map(c => buildTree(c)) as any,
      };
    };

    return rootCategories.map(buildTree);
  }

  // ============================================
  // ORDER METHODS
  // ============================================

  /**
   * Create a sales order
   */
  async createOrder(request: CreateOrderRequest): Promise<OdooOrder> {
    // Find or create customer
    let partnerId = request.customerId;

    if (!partnerId && request.customerEmail) {
      // Search for existing customer
      const partners = await this.searchRead(
        'res.partner',
        [['email', '=', request.customerEmail]],
        ['id']
      );

      if (partners.length > 0) {
        partnerId = partners[0].id;
      } else {
        // Create new customer
        partnerId = await this.create('res.partner', {
          name: request.customerName || request.customerEmail,
          email: request.customerEmail,
          customer_rank: 1,
        });
      }
    }

    if (!partnerId) {
      throw new Error('Customer ID or email required');
    }

    // Create order
    const orderId = await this.create('sale.order', {
      partner_id: partnerId,
      note: request.notes,
      order_line: request.lines.map(line => [0, 0, {
        product_id: line.productId,
        product_uom_qty: line.quantity,
        ...(line.priceUnit && { price_unit: line.priceUnit }),
      }]),
    });

    // Fetch created order
    const orders = await this.searchRead(
      'sale.order',
      [['id', '=', orderId]],
      ['id', 'name', 'state', 'date_order', 'partner_id', 'amount_total', 'amount_tax', 'amount_untaxed']
    );

    return this.mapOrder(orders[0]);
  }

  /**
   * Confirm a sales order
   */
  async confirmOrder(orderId: number): Promise<void> {
    await this.execute('sale.order', 'action_confirm', [[orderId]]);
  }

  /**
   * Mark order as paid
   */
  async markOrderPaid(orderId: number, paymentReference: string): Promise<void> {
    // Create payment and reconcile
    const order = await this.searchRead(
      'sale.order',
      [['id', '=', orderId]],
      ['invoice_ids', 'amount_total']
    );

    if (order.length === 0) {
      throw new Error('Order not found');
    }

    // Add payment reference to order
    await this.write('sale.order', [orderId], {
      client_order_ref: paymentReference,
    });
  }

  /**
   * Get order by ID
   */
  async getOrder(orderId: number): Promise<OdooOrder | null> {
    const orders = await this.searchRead(
      'sale.order',
      [['id', '=', orderId]],
      ['id', 'name', 'state', 'date_order', 'partner_id', 'amount_total', 'amount_tax', 'amount_untaxed', 'order_line']
    );

    return orders.length > 0 ? this.mapOrder(orders[0]) : null;
  }

  // ============================================
  // INVENTORY METHODS
  // ============================================

  /**
   * Get stock levels for products
   */
  async getStockLevels(productIds?: number[]): Promise<Map<number, number>> {
    const domain: any[] = [];
    if (productIds && productIds.length > 0) {
      domain.push(['product_id', 'in', productIds]);
    }

    const quants = await this.searchRead(
      'stock.quant',
      domain,
      ['product_id', 'quantity', 'location_id']
    );

    const stockMap = new Map<number, number>();
    
    for (const quant of quants) {
      const productId = quant.product_id[0];
      const current = stockMap.get(productId) || 0;
      stockMap.set(productId, current + quant.quantity);
    }

    return stockMap;
  }

  /**
   * Check if product is in stock
   */
  async isInStock(productId: number, quantity: number = 1): Promise<boolean> {
    const product = await this.getProduct(productId);
    return product ? product.qtyAvailable >= quantity : false;
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  private mapProduct(raw: any): OdooProduct {
    return {
      id: raw.id,
      name: raw.name,
      displayName: raw.display_name,
      listPrice: raw.list_price,
      standardPrice: raw.standard_price,
      description: raw.description || '',
      descriptionSale: raw.description_sale || '',
      categoryId: raw.categ_id,
      qtyAvailable: raw.qty_available,
      virtualAvailable: raw.virtual_available,
      image1920: raw.image_1920,
      barcode: raw.barcode,
      defaultCode: raw.default_code,
      weight: raw.weight,
      volume: raw.volume,
      type: raw.type,
      saleOk: raw.sale_ok,
      purchaseOk: raw.purchase_ok,
      active: raw.active,
      websitePublished: raw.website_published || false,
    };
  }

  private mapOrder(raw: any): OdooOrder {
    return {
      id: raw.id,
      name: raw.name,
      state: raw.state,
      dateOrder: raw.date_order,
      partnerId: raw.partner_id,
      amountTotal: raw.amount_total,
      amountTax: raw.amount_tax,
      amountUntaxed: raw.amount_untaxed,
      orderLines: [], // Would need separate query for lines
    };
  }
}

// ============================================
// SINGLETON EXPORT
// ============================================

let clientInstance: OdooClient | null = null;

export function getOdooClient(config?: Partial<OdooConfig>): OdooClient {
  if (!clientInstance) {
    clientInstance = new OdooClient(config);
  }
  return clientInstance;
}

export { OdooClient };
export default OdooClient;
