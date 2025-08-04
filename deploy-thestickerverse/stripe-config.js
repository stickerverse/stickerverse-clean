// Stripe Configuration for Stickerverse
// This file handles Stripe integration for payment processing

/* global Stripe */

// Live Stripe publishable key - safe for frontend use
const STRIPE_PUBLISHABLE_KEY = 'pk_test_your_publishable_key_here';

// Pricing Data - Based on your CSV pricing structure
const PRICING_DATA = {
    basePrices: {
        1: 1.00, 2: 1.07, 3: 1.11, 4: 1.17, 5: 1.21, 6: 1.25, 7: 1.29, 8: 1.33, 9: 1.35, 10: 1.39,
        11: 1.44, 12: 1.48, 13: 1.52, 14: 1.54, 15: 1.58, 16: 1.62, 17: 1.64, 18: 1.68, 19: 1.72, 20: 1.74,
        21: 1.78, 22: 1.81, 23: 1.85, 24: 1.87, 25: 1.91, 26: 1.93, 27: 1.97, 28: 2.01, 29: 2.03, 30: 2.07,
        31: 2.09, 32: 2.11, 33: 2.15, 34: 2.17, 35: 2.22, 36: 2.24
    },
    quantityDiscounts: {
        50: { 1: 0.00, 2: 0.00, 3: 0.00, 9: 0.00, 18: 0.00, 36: 0.00 },
        100: { 1: 0.43, 2: 0.42, 3: 0.40, 9: 0.35, 18: 0.30, 36: 0.25 },
        200: { 1: 0.67, 2: 0.64, 3: 0.62, 9: 0.54, 18: 0.47, 36: 0.40 },
        300: { 1: 0.75, 2: 0.75, 3: 0.70, 9: 0.61, 18: 0.54, 36: 0.47 },
        500: { 1: 0.81, 2: 0.79, 3: 0.76, 9: 0.68, 18: 0.61, 36: 0.53 },
        1000: { 1: 0.87, 2: 0.84, 3: 0.81, 9: 0.74, 18: 0.67, 36: 0.60 }
    },
    materialMultipliers: {
        'vinyl': 1.0,
        'holographic': 1.4,
        'chrome': 1.3,
        'glitter': 1.2,
        'clear': 1.1
    }
};

class StickerverseStripe {
    constructor() {
        this.stripe = null;
        this.cart = this.loadCart();
        this.init();
    }

    async init() {
        try {
            // Load Stripe.js
            if (typeof Stripe === 'undefined') {
                // Load Stripe.js from CDN if not already loaded
                await this.loadStripeJS();
            }
            
            this.stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
            console.log('💳 Stripe initialized successfully');
            this.setupEventListeners();
        } catch (error) {
            console.error('Failed to initialize Stripe:', error);
        }
    }

    async loadStripeJS() {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://js.stripe.com/v3/';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // Sticker Pricing Calculation Functions
    calculateStickerPrice(sizeInches, quantity, material = 'vinyl') {
        // Convert size to square inches
        let squareInches;
        if (typeof sizeInches === 'string') {
            // Handle formats like "2x2", "3x3", etc.
            const dimensions = sizeInches.toLowerCase().replace(/['"inches\s]/g, '').split('x');
            if (dimensions.length === 2) {
                squareInches = parseFloat(dimensions[0]) * parseFloat(dimensions[1]);
            } else if (dimensions.length === 1) {
                // Assume square if only one dimension
                const side = parseFloat(dimensions[0]);
                squareInches = side * side;
            } else {
                squareInches = 9; // Default to 3x3
            }
        } else {
            squareInches = sizeInches;
        }

        // Round to nearest square inch we have pricing for
        squareInches = Math.max(1, Math.min(36, Math.round(squareInches)));

        // Get base price for this square inch
        let basePrice = PRICING_DATA.basePrices[squareInches] || PRICING_DATA.basePrices[9]; // Default to 3x3

        // Apply quantity discount
        const quantityTier = this.getQuantityTier(quantity);
        const discount = PRICING_DATA.quantityDiscounts[quantityTier]?.[squareInches] || 0;
        basePrice = Math.max(0.50, basePrice - discount); // Minimum 50 cents per sticker

        // Apply material multiplier
        const materialType = material.toLowerCase();
        const multiplier = PRICING_DATA.materialMultipliers[materialType] || 1.0;
        basePrice *= multiplier;

        return Math.round(basePrice * 100) / 100; // Round to nearest cent
    }

    getQuantityTier(quantity) {
        const tiers = [50, 100, 200, 300, 500, 1000];
        for (let i = tiers.length - 1; i >= 0; i--) {
            if (quantity >= tiers[i]) {
                return tiers[i];
            }
        }
        return 50; // Default to 50 if quantity is less
    }

    // Cart Management Functions
    loadCart() {
        const cartData = localStorage.getItem('stickerverse_cart');
        return cartData ? JSON.parse(cartData) : {
            items: [],
            total: 0,
            tax: 0,
            shipping: 0
        };
    }

    saveCart() {
        localStorage.setItem('stickerverse_cart', JSON.stringify(this.cart));
        this.updateCartUI();
        this.updateCartCount();
    }

    addToCart(product) {
        const existingItem = this.cart.items.find(item => 
            item.id === product.id && 
            JSON.stringify(item.options) === JSON.stringify(product.options)
        );

        // Calculate proper pricing for stickers
        let finalPrice = product.price;
        if (product.category && product.category.toLowerCase().includes('sticker')) {
            const size = product.options?.size || product.size || '3x3';
            const quantity = product.quantity || 1;
            const material = this.extractMaterialFromCategory(product.category);
            finalPrice = this.calculateStickerPrice(size, quantity, material);
        }

        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
            // Update price based on new quantity
            if (product.category && product.category.toLowerCase().includes('sticker')) {
                const size = existingItem.options?.size || existingItem.size || '3x3';
                const material = this.extractMaterialFromCategory(existingItem.category);
                existingItem.price = this.calculateStickerPrice(size, existingItem.quantity, material);
            }
        } else {
            this.cart.items.push({
                id: product.id,
                name: product.name,
                price: finalPrice,
                quantity: product.quantity || 1,
                image: product.image,
                options: product.options || {},
                category: product.category,
                originalPrice: product.price // Keep original for reference
            });
        }

        this.calculateTotals();
        this.saveCart();
        this.showMessage(`${product.name} added to cart! Price: $${finalPrice.toFixed(2)} each`, 'success');
    }

    extractMaterialFromCategory(category) {
        if (!category) return 'vinyl';
        const cat = category.toLowerCase();
        if (cat.includes('vinyl')) return 'vinyl';
        if (cat.includes('holographic')) return 'holographic';
        if (cat.includes('chrome')) return 'chrome';
        if (cat.includes('glitter')) return 'glitter';
        if (cat.includes('clear')) return 'clear';
        return 'vinyl';
    }

    removeFromCart(itemId, options = {}) {
        this.cart.items = this.cart.items.filter(item => 
            !(item.id === itemId && JSON.stringify(item.options) === JSON.stringify(options))
        );
        this.calculateTotals();
        this.saveCart();
    }

    updateQuantity(itemId, quantity, options = {}) {
        const item = this.cart.items.find(item => 
            item.id === itemId && JSON.stringify(item.options) === JSON.stringify(options)
        );
        
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(itemId, options);
            } else {
                item.quantity = quantity;
                
                // Recalculate price for stickers based on new quantity
                if (item.category && item.category.toLowerCase().includes('sticker')) {
                    const size = item.options?.size || '3x3';
                    const material = this.extractMaterialFromCategory(item.category);
                    item.price = this.calculateStickerPrice(size, quantity, material);
                }
                
                this.calculateTotals();
                this.saveCart();
            }
        }
    }

    clearCart() {
        this.cart = {
            items: [],
            total: 0,
            tax: 0,
            shipping: 0
        };
        this.saveCart();
    }

    calculateTotals() {
        const subtotal = this.cart.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);

        // Calculate tax (8.5% sales tax - adjust based on your state requirements)
        this.cart.tax = subtotal * 0.085;
        
        // Free shipping always (as advertised on your website)
        this.cart.shipping = 0;
        
        this.cart.subtotal = subtotal;
        this.cart.total = subtotal + this.cart.tax + this.cart.shipping;
    }

    // Stripe Checkout Functions
    async createCheckoutSession() {
        if (this.cart.items.length === 0) {
            this.showMessage('Your cart is empty', 'error');
            return;
        }

        try {
            // In a real implementation, you would send this to your backend
            // For now, we'll simulate the line items for Stripe
            const lineItems = this.cart.items.map(item => ({
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                        images: item.image ? [item.image] : [],
                        description: this.formatProductDescription(item)
                    },
                    unit_amount: Math.round(item.price * 100) // Convert to cents
                },
                quantity: item.quantity
            }));

            // Add shipping as a line item if applicable
            if (this.cart.shipping > 0) {
                lineItems.push({
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: 'Shipping'
                        },
                        unit_amount: Math.round(this.cart.shipping * 100)
                    },
                    quantity: 1
                });
            }

            // Add tax as a line item
            if (this.cart.tax > 0) {
                lineItems.push({
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: 'Tax'
                        },
                        unit_amount: Math.round(this.cart.tax * 100)
                    },
                    quantity: 1
                });
            }

            // Note: In production, you need a backend endpoint to create the checkout session
            // This is a client-side demo - you'll need to implement server-side logic
            console.log('Checkout data prepared:', { lineItems, cart: this.cart });
            
            // For demo purposes, show a message about backend requirement
            this.showMessage('Backend integration required for actual payments', 'info');
            
            // Simulate successful checkout for demo
            setTimeout(() => {
                this.handleCheckoutSuccess();
            }, 2000);

        } catch (error) {
            console.error('Checkout error:', error);
            this.showMessage('Checkout failed. Please try again.', 'error');
        }
    }

    formatProductDescription(item) {
        let description = `${item.category || 'Custom Product'}`;
        if (item.options && Object.keys(item.options).length > 0) {
            const optionsStr = Object.entries(item.options)
                .map(([key, value]) => `${key}: ${value}`)
                .join(', ');
            description += ` - ${optionsStr}`;
        }
        return description;
    }

    handleCheckoutSuccess() {
        // Store order data
        const order = {
            id: 'order_' + Date.now(),
            items: [...this.cart.items],
            total: this.cart.total,
            date: new Date().toISOString(),
            status: 'confirmed'
        };

        localStorage.setItem('stickerverse_last_order', JSON.stringify(order));
        
        // Clear cart
        this.clearCart();
        
        // Redirect to success page
        window.location.href = 'checkout-success.html';
    }

    // UI Update Functions
    updateCartUI() {
        const cartContainer = document.querySelector('[data-cart="items"]');
        const cartEmpty = document.querySelector('[data-cart="empty"]');
        const cartContent = document.querySelector('[data-cart="content"]');

        if (!cartContainer) return;

        if (this.cart.items.length === 0) {
            if (cartEmpty) cartEmpty.style.display = 'block';
            if (cartContent) cartContent.style.display = 'none';
            return;
        }

        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartContent) cartContent.style.display = 'block';

        cartContainer.innerHTML = this.cart.items.map(item => {
            const isSticker = item.category && item.category.toLowerCase().includes('sticker');
            const quantityTier = isSticker ? this.getQuantityTier(item.quantity) : null;
            const showVolumeDiscount = isSticker && quantityTier > 50;
            
            return `
            <div class="cart-item" data-item-id="${item.id}">
                <div class="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                    ${item.image ? `<img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">` : ''}
                    <div class="flex-1">
                        <h3 class="text-white font-medium">${item.name}</h3>
                        <p class="text-gray-300 text-sm">$${item.price.toFixed(2)} each</p>
                        ${showVolumeDiscount ? `<p class="text-green-400 text-xs">✓ Volume discount (${quantityTier}+ qty)</p>` : ''}
                        ${this.formatItemOptions(item.options)}
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="window.StickerverseStripe.updateQuantity('${item.id}', ${item.quantity - 1}, ${JSON.stringify(item.options).replace(/"/g, '&quot;')})" 
                                class="w-8 h-8 bg-white/10 rounded text-white hover:bg-white/20">-</button>
                        <span class="text-white px-2">${item.quantity}</span>
                        <button onclick="window.StickerverseStripe.updateQuantity('${item.id}', ${item.quantity + 1}, ${JSON.stringify(item.options).replace(/"/g, '&quot;')})" 
                                class="w-8 h-8 bg-white/10 rounded text-white hover:bg-white/20">+</button>
                    </div>
                    <div class="text-right">
                        <p class="text-white font-medium">$${(item.price * item.quantity).toFixed(2)}</p>
                        <button onclick="window.StickerverseStripe.removeFromCart('${item.id}', ${JSON.stringify(item.options).replace(/"/g, '&quot;')})" 
                                class="text-red-400 hover:text-red-300 text-sm mt-1">Remove</button>
                    </div>
                </div>
            </div>
        `;
        }).join('');

        // Update totals
        this.updateCartTotals();
    }

    formatItemOptions(options) {
        if (!options || Object.keys(options).length === 0) return '';
        
        const optionsStr = Object.entries(options)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ');
        return `<p class="text-gray-400 text-xs">${optionsStr}</p>`;
    }

    updateCartTotals() {
        const elements = {
            subtotal: document.querySelector('[data-cart="subtotal"]'),
            tax: document.querySelector('[data-cart="tax"]'),
            shipping: document.querySelector('[data-cart="shipping"]'),
            total: document.querySelector('[data-cart="total"]')
        };

        if (elements.subtotal) elements.subtotal.textContent = `$${this.cart.subtotal.toFixed(2)}`;
        if (elements.tax) elements.tax.textContent = `$${this.cart.tax.toFixed(2)}`;
        if (elements.shipping) elements.shipping.textContent = 'FREE';
        if (elements.total) elements.total.textContent = `$${this.cart.total.toFixed(2)}`;
    }

    // Helper function to get pricing info for display
    getPricingInfo(size, quantity, material = 'vinyl') {
        const price = this.calculateStickerPrice(size, quantity, material);
        const quantityTier = this.getQuantityTier(quantity);
        
        return {
            unitPrice: price,
            totalPrice: price * quantity,
            quantityTier: quantityTier,
            size: size,
            material: material,
            savings: quantityTier > 50 ? `Volume discount applied (${quantityTier}+ quantity)` : null
        };
    }

    updateCartCount() {
        const cartCount = this.cart.items.reduce((total, item) => total + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('[data-cart="count"]');
        
        cartCountElements.forEach(element => {
            element.textContent = cartCount;
            element.style.display = cartCount > 0 ? 'inline-block' : 'none';
        });
    }

    setupEventListeners() {
        // Checkout button
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-action="checkout"]')) {
                e.preventDefault();
                this.createCheckoutSession();
            }
        });

        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-action="add-to-cart"]')) {
                e.preventDefault();
                const button = e.target;
                const productData = this.extractProductData(button);
                if (productData) {
                    this.addToCart(productData);
                }
            }
        });
    }

    extractProductData(button) {
        // Extract product data from button or closest product container
        const productContainer = button.closest('[data-product]');
        if (!productContainer) return null;

        return {
            id: productContainer.dataset.productId || button.dataset.productId,
            name: productContainer.dataset.productName || button.dataset.productName,
            price: parseFloat(productContainer.dataset.productPrice || button.dataset.productPrice || 0),
            image: productContainer.dataset.productImage || button.dataset.productImage,
            category: productContainer.dataset.productCategory || button.dataset.productCategory,
            quantity: parseInt(button.dataset.quantity || 1),
            options: this.extractProductOptions(productContainer)
        };
    }

    extractProductOptions(container) {
        const options = {};
        const optionElements = container.querySelectorAll('[data-option]');
        
        optionElements.forEach(element => {
            const optionName = element.dataset.option;
            let optionValue;
            
            if (element.type === 'radio' || element.type === 'checkbox') {
                if (element.checked) {
                    optionValue = element.value;
                }
            } else {
                optionValue = element.value;
            }
            
            if (optionValue) {
                options[optionName] = optionValue;
            }
        });
        
        return options;
    }

    showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.stripe-message');
        existingMessages.forEach(msg => msg.remove());

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `stripe-message stripe-message-${type}`;
        messageDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 500;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            transition: all 0.3s ease;
        `;

        const colors = {
            success: { bg: '#10b981', color: 'white' },
            error: { bg: '#ef4444', color: 'white' },
            info: { bg: '#3b82f6', color: 'white' }
        };

        const color = colors[type] || colors.info;
        messageDiv.style.backgroundColor = color.bg;
        messageDiv.style.color = color.color;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.opacity = '0';
                messageDiv.style.transform = 'translateX(100%)';
                setTimeout(() => messageDiv.remove(), 300);
            }
        }, 4000);
    }
}

// Initialize Stripe integration
window.StickerverseStripe = new StickerverseStripe();

console.log('💳 Stickerverse Stripe integration loaded'); 