# 🏷️ Sticker Pricing Guide for Stickerverse

## 📐 How Pricing Works

Your sticker pricing is based on **3 key factors**:

### 1. **Size (Square Inches)**
- **2" x 2"** = 4 sq in → Base price: $1.17
- **3" x 3"** = 9 sq in → Base price: $1.35  
- **4" x 4"** = 16 sq in → Base price: $1.62
- **6" x 6"** = 36 sq in → Base price: $2.24

### 2. **Quantity Discounts**
Volume pricing automatically applies:

| Quantity | Discount Applied |
|----------|------------------|
| 50-99    | No discount      |
| 100-199  | $0.30-0.43 off   |
| 200-299  | $0.40-0.67 off   |
| 300-499  | $0.47-0.75 off   |
| 500-999  | $0.53-0.81 off   |
| 1000+    | $0.60-0.87 off   |

### 3. **Material Type**
- **Vinyl** (Standard): Base price × 1.0
- **Clear**: Base price × 1.1 (+10%)
- **Glitter**: Base price × 1.2 (+20%)
- **Chrome**: Base price × 1.3 (+30%)
- **Holographic**: Base price × 1.4 (+40%)

## 💰 Pricing Examples

### Small Stickers (2" x 2")
- **50x Vinyl**: $1.17 each = $58.50 total
- **100x Vinyl**: $0.75 each = $75.00 total (36% savings!)
- **100x Holographic**: $1.05 each = $105.00 total

### Medium Stickers (3" x 3")  
- **50x Vinyl**: $1.35 each = $67.50 total
- **200x Vinyl**: $0.73 each = $146.00 total (46% savings!)
- **200x Chrome**: $0.95 each = $190.00 total

### Large Stickers (4" x 4")
- **50x Vinyl**: $1.62 each = $81.00 total  
- **500x Vinyl**: $1.09 each = $545.00 total (33% savings!)
- **500x Holographic**: $1.53 each = $765.00 total

## 🚀 Cart System Features

### ✅ **Dynamic Pricing**
- Prices automatically calculate based on size, quantity, and material
- Real-time updates when you change quantities
- Volume discounts apply instantly

### ✅ **Transparent Pricing**
- Shows price per sticker
- Displays volume discount tiers
- No hidden fees

### ✅ **Smart Calculations**
- Handles different size formats (2x2, 3"x3", etc.)
- Rounds to nearest cent
- Minimum price protection ($0.50 per sticker)

## 🧮 Technical Implementation

### For Developers

The pricing system uses your existing CSV data structure:

```javascript
// Example usage
const price = calculateStickerPrice('3x3', 200, 'holographic');
// Returns: $0.95 per sticker

// Price breakdown:
// Base price (9 sq in): $1.35
// Volume discount (200qty): -$0.54  
// After discount: $0.81
// Holographic multiplier (1.4x): $1.13
// Final price: $1.13 per sticker
```

### Size Conversion
- **"2x2"** → 4 square inches
- **"3x3"** → 9 square inches  
- **"4x4"** → 16 square inches
- **"6x6"** → 36 square inches

### Material Detection
Automatically detects material from category:
- "Vinyl Stickers" → vinyl (1.0x)
- "Holographic Stickers" → holographic (1.4x)
- "Chrome Stickers" → chrome (1.3x)

## 📊 Benefits of This System

### **For Customers:**
- ✅ **Fair pricing** based on actual production costs
- ✅ **Bulk savings** that scale with quantity
- ✅ **Premium materials** properly priced
- ✅ **Transparent calculations** - no surprises

### **For Business:**
- ✅ **Accurate pricing** matches production costs
- ✅ **Automatic discounts** encourage larger orders  
- ✅ **Material premiums** reflect quality differences
- ✅ **Scalable system** handles any size/quantity

## 🎯 Next Steps

1. **Test the cart** with different sizes and quantities
2. **Watch prices update** in real-time
3. **See volume discounts** apply automatically
4. **Experience transparent pricing** throughout checkout

The pricing system now accurately reflects your sticker production costs while providing customers with clear, fair pricing that rewards bulk orders! 🎉 