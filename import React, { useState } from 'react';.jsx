import React, { useState } from 'react';

const StickerCustomizer = () => {
  const [selectedProduct, setSelectedProduct] = useState('die-cut-sticker');
  const [selectedShape, setSelectedShape] = useState('contour-cut');
  const [selectedMaterial, setSelectedMaterial] = useState('vinyl');
  const [selectedFinish, setSelectedFinish] = useState('glossy');
  const [selectedSize, setSelectedSize] = useState('3x3');
  const [selectedQuantity, setSelectedQuantity] = useState('100');

  const productOptions = [
    { value: 'die-cut-sticker', label: 'Die Cut Sticker' },
    { value: 'circle-sticker', label: 'Circle Sticker' },
    { value: 'square-sticker', label: 'Square Sticker' },
    { value: 'holographic-sticker', label: 'Holographic Sticker' }
  ];

  const shapeOptions = [
    { value: 'contour-cut', label: 'Contour Cut' },
    { value: 'square', label: 'Square' },
    { value: 'circle', label: 'Circle' },
    { value: 'rounded-corners', label: 'Rounded Corners' }
  ];

  const materialOptions = [
    { value: 'vinyl', label: 'Vinyl', className: 'material-vinyl' },
    { value: 'holographic', label: 'Holographic', className: 'material-holographic' },
    { value: 'transparent', label: 'Transparent', className: 'material-transparent' },
    { value: 'glitter', label: 'Glitter', className: 'material-glitter' },
    { value: 'mirror', label: 'Mirror', className: 'material-mirror' },
    { value: 'pixie', label: 'Pixie Dust', className: 'material-pixie' }
  ];

  const finishOptions = [
    { value: 'glossy', label: 'Glossy' },
    { value: 'matte', label: 'Matte' },
    { value: 'satin', label: 'Satin' }
  ];

  const sizeOptions = [
    { value: '2x2', label: '2" × 2"' },
    { value: '3x3', label: '3" × 3"' },
    { value: '4x4', label: '4" × 4"' },
    { value: '5x5', label: '5" × 5"' },
    { value: '6x6', label: '6" × 6"' },
    { value: '7x7', label: '7" × 7"' },
    { value: '8x8', label: '8" × 8"' },
    { value: '9x9', label: '9" × 9"' },
    { value: '10x10', label: '10" × 10"' },
    { value: 'custom', label: 'Custom size' }
  ];

  const quantityOptions = [
    { value: '55', label: '55 pcs', price: '$26', discount: '' },
    { value: '100', label: '100 pcs', price: '$47', discount: '' },
    { value: '200', label: '200 pcs', price: '$64', discount: '-32%' },
    { value: '300', label: '300 pcs', price: '$96', discount: '-32%' },
    { value: '500', label: '500 pcs', price: '$114', discount: '-52%' },
    { value: '600', label: '600 pcs', price: '$136', discount: '-52%' },
    { value: '900', label: '900 pcs', price: '$175', discount: '-59%' },
    { value: '1200', label: '1200 pcs', price: '$201', discount: '-65%' },
    { value: '1500', label: '1500 pcs', price: '$252', discount: '-65%' },
    { value: 'custom', label: 'Custom quantity', price: '', discount: '' }
  ];

  const handleUpload = () => {
    const selectedProductLabel = productOptions.find(p => p.value === selectedProduct)?.label;
    const selectedQuantityData = quantityOptions.find(q => q.value === selectedQuantity);
    
    const params = new URLSearchParams({
      productid: selectedProduct,
      productname: selectedProductLabel || '',
      shape: selectedShape,
      material: selectedMaterial,
      finish: selectedFinish,
      size: selectedSize,
      quantity: selectedQuantity,
      price: selectedQuantityData?.price.replace('$', '') || ''
    });
    
    // In a real app, you'd navigate to the customizer page
    console.log('Redirecting to customizer with params:', params.toString());
    // window.location.href = '/customizer.html?' + params.toString();
  };

  return (
    <div className="shopify-section">
      <div className="container">
        <style jsx>{`
          .sticker-customizer-container {
            max-width: 800px;
            margin: 60px auto;
            padding: 0 20px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
          
          .customizer-header {
            margin-bottom: 30px;
            text-align: center;
          }
          
          .customizer-title {
            font-size: 32px;
            font-weight: 700;
            color: #333;
            margin: 0 0 10px 0;
            line-height: 1.2;
          }
          
          .customizer-subtitle {
            font-size: 16px;
            color: #666;
            margin: 0;
            line-height: 1.4;
          }
          
          .customizer-content {
            display: flex;
            flex-direction: column;
            gap: 40px;
            margin-top: 40px;
          }
          
          .customizer-section {
            background: #fff;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          }
          
          .section-title {
            font-size: 20px;
            font-weight: 600;
            color: #333;
            margin: 0 0 20px 0;
            display: flex;
            align-items: center;
          }
          
          .section-number {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            background: #f0f0f0;
            border-radius: 50%;
            margin-right: 12px;
            font-size: 16px;
            font-weight: 700;
            color: #555;
          }
          
          .product-select {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 16px;
            background-color: white;
            margin-bottom: 20px;
            cursor: pointer;
          }
          
          .shape-options {
            margin-top: 20px;
          }
          
          .shape-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin: 0 0 15px 0;
          }
          
          .shape-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 10px;
          }
          
          .shape-option {
            display: flex;
            align-items: center;
            padding: 8px 12px;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s ease;
            background: white;
          }
          
          .shape-option:hover {
            border-color: #ccc;
            background: #f9f9f9;
          }
          
          .shape-option.selected {
            background: #f0f0f0;
            border-color: #999;
          }
          
          .shape-option input[type="radio"] {
            margin-right: 10px;
            transform: scale(1.1);
          }
          
          .shape-option label {
            font-size: 14px;
            color: #333;
            cursor: pointer;
            font-weight: 500;
          }
          
          .material-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            gap: 12px;
          }
          
          .material-option {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 16px 12px;
            border: 2px solid #e0e0e0;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            background: white;
            text-align: center;
          }
          
          .material-option:hover {
            border-color: #bbb;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          
          .material-option.selected {
            border-color: #405de6;
            background: #f8f9ff;
          }
          
          .material-icon {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            margin-bottom: 8px;
            position: relative;
            overflow: hidden;
          }
          
          .material-vinyl { 
            background: linear-gradient(135deg, #f5f5f5, #e0e0e0); 
          }
          .material-holographic { 
            background: linear-gradient(135deg, #ff6b9d, #c4b5fd, #60a5fa, #34d399); 
          }
          .material-transparent { 
            background: linear-gradient(45deg, #f0f0f0 25%, transparent 25%), 
                        linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), 
                        linear-gradient(45deg, transparent 75%, #f0f0f0 75%), 
                        linear-gradient(-45deg, transparent 75%, #f0f0f0 75%);
            background-size: 8px 8px;
            background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
          }
          .material-glitter { 
            background: linear-gradient(135deg, #ffd700, #ffed4e, #fbbf24); 
          }
          .material-mirror { 
            background: linear-gradient(135deg, #e5e7eb, #d1d5db, #9ca3af); 
          }
          .material-pixie { 
            background: linear-gradient(135deg, #f3e8ff, #e9d5ff, #c4b5fd); 
          }
          
          .material-label {
            font-size: 13px;
            font-weight: 600;
            color: #333;
          }
          
          .finish-select {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-size: 14px;
            background-color: white;
            margin-top: 20px;
            cursor: pointer;
          }
          
          .size-quantity-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          }
          
          .size-quantity-table th {
            background: #f8f9fa;
            padding: 12px 8px;
            text-align: left;
            font-weight: 600;
            color: #333;
            border-bottom: 2px solid #e9ecef;
          }
          
          .size-quantity-table td {
            padding: 12px 8px;
            border-bottom: 1px solid #e9ecef;
            cursor: pointer;
            transition: background-color 0.2s ease;
          }
          
          .size-quantity-table tr:hover td {
            background-color: #f8f9fa;
          }
          
          .size-quantity-table tr.selected td {
            background-color: #e3f2fd;
            font-weight: 600;
          }
          
          .quantity-table td:nth-child(2) {
            font-weight: 600;
            color: #333;
          }
          
          .quantity-table td:nth-child(3) {
            font-weight: 700;
            color: #2d5aa0;
          }
          
          .quantity-table td:nth-child(4) {
            color: #059669;
            font-weight: 600;
          }
          
          .upload-section {
            text-align: center;
            margin-top: 20px;
          }
          
          .upload-button {
            background: linear-gradient(135deg, #ffd60a, #fbbf24);
            color: #1f2937;
            border: none;
            padding: 16px 48px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: none;
            box-shadow: 0 4px 16px rgba(251, 191, 36, 0.3);
            width: 100%;
            max-width: 300px;
          }
          
          .upload-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
            background: linear-gradient(135deg, #f59e0b, #f97316);
          }
          
          .custom-row {
            color: #6b7280;
            font-style: italic;
          }
          
          @media (max-width: 600px) {
            .sticker-customizer-container {
              padding: 0 15px;
              margin: 40px auto;
            }
            
            .customizer-title {
              font-size: 24px;
            }
            
            .shape-grid,
            .material-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
        `}</style>
        
        <div className="sticker-customizer-container">
          <div className="customizer-header">
            <h1 className="customizer-title">Print customized stickers</h1>
            <p className="customizer-subtitle">Choose your desired outline, size, quantity and material. Upload your design and go to our editor.</p>
          </div>
          
          <div className="customizer-content">
            {/* Product Section */}
            <div className="customizer-section">
              <h3 className="section-title">
                <span className="section-number">1</span>
                Select Product
              </h3>
              <select 
                className="product-select" 
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
              >
                {productOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <div className="shape-options">
                <h4 className="shape-title">Choose Shape</h4>
                <div className="shape-grid">
                  {shapeOptions.map(option => (
                    <div 
                      key={option.value}
                      className={`shape-option ${selectedShape === option.value ? 'selected' : ''}`}
                      onClick={() => setSelectedShape(option.value)}
                    >
                      <input 
                        type="radio" 
                        name="shape" 
                        value={option.value}
                        checked={selectedShape === option.value}
                        onChange={() => setSelectedShape(option.value)}
                      />
                      <label>{option.label}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Material Section */}
            <div className="customizer-section">
              <h3 className="section-title">
                <span className="section-number">2</span>
                Select Material
              </h3>
              <div className="material-grid">
                {materialOptions.map(option => (
                  <div 
                    key={option.value}
                    className={`material-option ${selectedMaterial === option.value ? 'selected' : ''}`}
                    onClick={() => setSelectedMaterial(option.value)}
                  >
                    <div className={`material-icon ${option.className}`}></div>
                    <div className="material-label">{option.label}</div>
                  </div>
                ))}
              </div>
              
              <h4 className="shape-title" style={{marginTop: '30px'}}>Select Finish</h4>
              <select 
                className="finish-select"
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
              >
                {finishOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Size Section */}
            <div className="customizer-section">
              <h3 className="section-title">
                <span className="section-number">3</span>
                Select Size
              </h3>
              <table className="size-quantity-table">
                <tbody>
                  {sizeOptions.map(option => (
                    <tr 
                      key={option.value}
                      className={`${selectedSize === option.value ? 'selected' : ''} ${option.value === 'custom' ? 'custom-row' : ''}`}
                      onClick={() => setSelectedSize(option.value)}
                    >
                      <td>{option.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Quantity Section */}
            <div className="customizer-section">
              <h3 className="section-title">
                <span className="section-number">4</span>
                Select Quantity
              </h3>
              <table className="size-quantity-table quantity-table">
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Discount</th>
                  </tr>
                </thead>
                <tbody>
                  {quantityOptions.map(option => (
                    <tr 
                      key={option.value}
                      className={`${selectedQuantity === option.value ? 'selected' : ''} ${option.value === 'custom' ? 'custom-row' : ''}`}
                      onClick={() => setSelectedQuantity(option.value)}
                    >
                      <td>{option.label}</td>
                      <td>{option.price}</td>
                      <td>{option.discount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Upload Section */}
            <div className="customizer-section">
              <h3 className="section-title">
                <span className="section-number">5</span>
                Upload Your Design
              </h3>
              <div className="upload-section">
                <button className="upload-button" onClick={handleUpload}>
                  Upload file
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickerCustomizer;