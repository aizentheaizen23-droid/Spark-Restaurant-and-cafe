import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, X, Plus, Minus, Check, ChevronRight, 
  MapPin, Clock, CreditCard, ShieldCheck, CheckCircle2, 
  ChevronDown, Phone, Mail, User, Car, Download, Calendar, Sparkles, AlertCircle
} from 'lucide-react';
import { MenuItem } from '../types';
import { CONTACT_INFO } from '../data';

export interface OrderCartItem {
  id: string; // unique cart item id (menuItem.id + stringified customizations)
  menuItem: MenuItem;
  quantity: number;
  customizations: {
    [key: string]: {
      value: string;
      priceOffset: number;
    };
  };
  notes: string;
  itemTotal: number; // calculated as (basePrice + offsets) * quantity
}

interface OnlineOrderSystemProps {
  cart: OrderCartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onAddItem: (item: MenuItem, quantity: number, customizations: any, notes: string) => void;
  activeCustomizerItem: MenuItem | null;
  setActiveCustomizerItem: (item: MenuItem | null) => void;
  isOpen: boolean; // control checkout sidebar visibility
  setIsOpen: (open: boolean) => void;
}

// Available custom options for different item categories
const CUSTOM_OPTIONS_MAPPING: {
  [category: string]: {
    name: string;
    type: 'single' | 'multiple';
    options: { label: string; price: number }[];
  }[];
} = {
  drinks: [
    {
      name: 'Milk Option',
      type: 'single',
      options: [
        { label: 'Whole Milk', price: 0 },
        { label: 'Oat Milk', price: 1.00 },
        { label: 'Almond Milk', price: 1.00 },
        { label: 'Coconut Milk', price: 1.00 },
        { label: 'No Milk (Black)', price: 0 }
      ]
    },
    {
      name: 'Sweetness',
      type: 'single',
      options: [
        { label: 'Regular Sweet', price: 0 },
        { label: 'Half Sweet', price: 0 },
        { label: 'Sugar-Free (Stevia)', price: 0.50 },
        { label: 'Unsweetened', price: 0 }
      ]
    },
    {
      name: 'Add-ons',
      type: 'multiple',
      options: [
        { label: 'Extra Espresso Shot', price: 1.50 },
        { label: 'Organic Vanilla Syrup', price: 0.50 },
        { label: 'Salted Caramel Drizzle', price: 0.50 },
        { label: 'Whipped Cream', price: 0.50 }
      ]
    }
  ],
  shisha: [
    {
      name: 'Lounge Hose Setup',
      type: 'single',
      options: [
        { label: 'Standard Leather Hose', price: 0 },
        { label: 'Ice Core Cooling Tip Hose', price: 4.00 },
        { label: 'Single-Use Hygienic Hose', price: 0 }
      ]
    },
    {
      name: 'Glass Chamber Coolant',
      type: 'single',
      options: [
        { label: 'Filtered Pure Water', price: 0 },
        { label: 'Crushed Ice Cooling Bath', price: 3.50 },
        { label: 'Aromatic Citrus-Infused Brew', price: 5.00 }
      ]
    },
    {
      name: 'Bowl Custom Fit',
      type: 'single',
      options: [
        { label: 'Classic Egyptian Clay Bowl', price: 0 },
        { label: 'Fresh Green Apple Carver Bowl', price: 10.00 },
        { label: 'Crown Pineapple Premium Bowl', price: 15.00 }
      ]
    }
  ],
  eats: [
    {
      name: 'Protein Preparation',
      type: 'single',
      options: [
        { label: 'Medium Rare (Recommended)', price: 0 },
        { label: 'Medium', price: 0 },
        { label: 'Medium Well', price: 0 },
        { label: 'Well Done', price: 0 }
      ]
    },
    {
      name: 'Rigatoni Style',
      type: 'single',
      options: [
        { label: 'Standard Al Dente Rigatoni', price: 0 },
        { label: 'Certified Gluten-Free Rigatoni', price: 2.00 }
      ]
    },
    {
      name: 'Gourmet Enhancements',
      type: 'multiple',
      options: [
        { label: 'Shaved Black Italian Truffle', price: 6.00 },
        { label: 'Caramelized Sweet Onions', price: 1.00 },
        { label: 'Aged English Cheddar Slice', price: 1.50 },
        { label: 'Sautéed Baby Wild Mushrooms', price: 2.50 }
      ]
    }
  ],
  desserts: [
    {
      name: 'Gelato Pairings',
      type: 'single',
      options: [
        { label: 'No Gelato', price: 0 },
        { label: ' Tahitian Bean Vanilla Gelato Scoop', price: 3.00 },
        { label: 'Premium Roasted Pistachio Gelato', price: 3.50 }
      ]
    },
    {
      name: 'Toppings & Glazes',
      type: 'multiple',
      options: [
        { label: 'Extra Slow Strawberry Reduction', price: 1.00 },
        { label: 'Warm Belgian Chocolate Sauce', price: 1.20 },
        { label: 'Roasted Caramelized Crushed Pecans', price: 1.50 }
      ]
    }
  ]
};

export default function OnlineOrderSystem({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onAddItem,
  activeCustomizerItem,
  setActiveCustomizerItem,
  isOpen,
  setIsOpen
}: OnlineOrderSystemProps) {
  // Modal states
  const [activeStep, setActiveStep] = useState<'cart' | 'details' | 'payment' | 'receipt'>('cart');
  
  // Customizer option selections
  const [selectedSingles, setSelectedSingles] = useState<{ [optionName: string]: { label: string; price: number } }>({});
  const [selectedMultiples, setSelectedMultiples] = useState<{ [optionName: string]: { label: string; price: number }[] }>({});
  const [customizerNotes, setCustomizerNotes] = useState('');
  const [customizerQty, setCustomizerQty] = useState(1);

  // Delivery vs Pickup Selection
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  
  // Form Inputs
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  
  // Delivery details
  const [streetAddress, setStreetAddress] = useState('');
  const [unitApt, setUnitApt] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  // Pickup details
  const [pickupTime, setPickupTime] = useState('ASAP (15-20 Min)');
  const [curbsidePickup, setCurbsidePickup] = useState(false);
  const [carInfo, setCarInfo] = useState('');

  // Payment simulated credit card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  
  // Processing States
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [processingStatusMsg, setProcessingStatusMsg] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [orderId, setOrderId] = useState('');

  // Auto-initialize standard selections when active customizer item changes
  useEffect(() => {
    if (activeCustomizerItem) {
      const options = CUSTOM_OPTIONS_MAPPING[activeCustomizerItem.category] || [];
      const initialSingles: typeof selectedSingles = {};
      const initialMultiples: typeof selectedMultiples = {};
      
      options.forEach(opt => {
        if (opt.type === 'single') {
          // Select first option by default
          initialSingles[opt.name] = opt.options[0];
        } else {
          initialMultiples[opt.name] = [];
        }
      });
      
      setSelectedSingles(initialSingles);
      setSelectedMultiples(initialMultiples);
      setCustomizerNotes('');
      setCustomizerQty(1);
    }
  }, [activeCustomizerItem]);

  // Calculations
  const parsePrice = (priceStr: string): number => {
    return parseFloat(priceStr.replace('$', '')) || 0;
  };

  const getCustomizerBaseUnitPrice = (): number => {
    if (!activeCustomizerItem) return 0;
    return parsePrice(activeCustomizerItem.price);
  };

  const getCustomizerCustomizationsPrice = (): number => {
    let extra = 0;
    (Object.values(selectedSingles) as { label: string; price: number }[]).forEach(opt => {
      extra += opt.price;
    });
    (Object.values(selectedMultiples) as { label: string; price: number }[][]).forEach(list => {
      list.forEach(opt => {
        extra += opt.price;
      });
    });
    return extra;
  };

  const getCustomizerTotalUnitPrice = (): number => {
    return getCustomizerBaseUnitPrice() + getCustomizerCustomizationsPrice();
  };

  const getCartSubtotal = (): number => {
    return cart.reduce((accum, item) => accum + item.itemTotal, 0);
  };

  const getDeliveryFee = (): number => {
    return orderType === 'delivery' ? 4.95 : 0;
  };

  const getOrderTotal = (): number => {
    return getCartSubtotal() + getDeliveryFee();
  };

  // Customs toggles
  const handleToggleSingle = (optionName: string, option: { label: string; price: number }) => {
    setSelectedSingles(prev => ({
      ...prev,
      [optionName]: option
    }));
  };

  const handleToggleMultiple = (optionName: string, option: { label: string; price: number }) => {
    setSelectedMultiples(prev => {
      const currentList = prev[optionName] || [];
      const exists = currentList.find(x => x.label === option.label);
      if (exists) {
        return {
          ...prev,
          [optionName]: currentList.filter(x => x.label !== option.label)
        };
      } else {
        return {
          ...prev,
          [optionName]: [...currentList, option]
        };
      }
    });
  };

  // Add Item inside Customizer panel
  const handleConfirmAddToCart = () => {
    if (!activeCustomizerItem) return;
    
    // Merge single and multiple customizations
    const finalCustoms: any = {};
    Object.keys(selectedSingles).forEach(k => {
      finalCustoms[k] = {
        value: selectedSingles[k].label,
        priceOffset: selectedSingles[k].price
      };
    });
    Object.keys(selectedMultiples).forEach(k => {
      if (selectedMultiples[k].length > 0) {
        finalCustoms[k] = {
          value: selectedMultiples[k].map(x => x.label).join(', '),
          priceOffset: selectedMultiples[k].reduce((a, b) => a + b.price, 0)
        };
      }
    });

    onAddItem(activeCustomizerItem, customizerQty, finalCustoms, customizerNotes);
    setActiveCustomizerItem(null); // Close modal
    setIsOpen(true); // Open the side cart summary to show the loaded order
  };

  // Details Validation
  const handleProceedToPayment = () => {
    const errors: string[] = [];
    if (!fullName.trim()) errors.push('Your Full Name is required.');
    if (!phone.trim()) errors.push('Phone/WhatsApp is required for confirmations.');
    if (!email.trim() || !email.includes('@')) errors.push('A valid Email address is required.');

    if (orderType === 'delivery') {
      if (!streetAddress.trim()) errors.push('Street Address detail is required for physical delivery.');
    } else {
      if (curbsidePickup && !carInfo.trim()) {
        errors.push('Tell us your Car Make/Model/Color for secure Curbside Delivery.');
      }
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    setActiveStep('payment');
  };

  // Card Formatting helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 16);
    // Format group of 4 digits
    const formatted = v.match(/.{1,4}/g)?.join(' ') || v;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) {
      v = v.slice(0, 2) + '/' + v.slice(2);
    }
    setCardExpiry(v);
  };

  // Simulated Secure Card Processing Flow
  const handleProcessOrder = () => {
    const errors: string[] = [];
    if (cardNumber.replaceAll(' ', '').length < 16) errors.push('Please enter a valid 16-digit card number.');
    if (!cardName.trim()) errors.push('Cardholder name cannot be left blank.');
    if (cardExpiry.length < 5) errors.push('Expiration date requires MM/YY format.');
    if (cardCvv.length < 3) errors.push('CVV Security PIN requires at least 3 digits.');

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    setIsProcessingPayment(true);
    
    // Staged real-time server gateway indicators
    const steps = [
      'Establishing SSL connection to Spark Vault Gateway...',
      'Validating token parameters with card issuer bank...',
      'Authorizing charge for $' + getOrderTotal().toFixed(2) + ' securely...',
      'Securing bank authorization clearance...',
      'Registering culinary order in chef kitchen console...'
    ];
    
    let currentStep = 0;
    setProcessingStatusMsg(steps[0]);

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setProcessingStatusMsg(steps[currentStep]);
      } else {
        clearInterval(interval);
        setIsProcessingPayment(false);
        // Generate random order ID
        const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        setOrderId(`SPARK-${dateStr}-${randomNum}`);
        setActiveStep('receipt');
      }
    }, 1200);
  };

  // Format cart customizations into clean strings for WhatsApp receipt
  const getWhatsAppReceiptMessage = () => {
    let orderDetails = `*🔥 NEW SPARK CAFE ONLINE ORDER * \n`;
    orderDetails += `--------------------------------------\n`;
    orderDetails += `*Order ID:* ${orderId}\n`;
    orderDetails += `*Customer:* ${fullName}\n`;
    orderDetails += `*Service:* ${orderType.toUpperCase()} \n`;
    orderDetails += `*Address/Details:* ${orderType === 'delivery' ? streetAddress + ' (Unit: ' + unitApt + ')' : curbsidePickup ? 'Curbside (' + carInfo + ')' : 'In-Store Pickup @ ' + pickupTime}\n`;
    orderDetails += `--------------------------------------\n\n`;

    cart.forEach(item => {
      orderDetails += `🔘 ${item.quantity}x *${item.menuItem.name}* (${item.menuItem.price})\n`;
      Object.keys(item.customizations).forEach(opt => {
        orderDetails += `   ▪️ _${opt}: ${item.customizations[opt].value}_\n`;
      });
      if (item.notes) {
        orderDetails += `   ▪️ _Note: ${item.notes}_\n`;
      }
      orderDetails += `\n`;
    });

    orderDetails += `--------------------------------------\n`;
    orderDetails += `*Subtotal:* $${getCartSubtotal().toFixed(2)}\n`;
    if (orderType === 'delivery') {
      orderDetails += `*Delivery Courier Fee:* $${getDeliveryFee().toFixed(2)}\n`;
    }
    orderDetails += `*Grand Total Paid (securely processed):* $${getOrderTotal().toFixed(2)}\n\n`;
    orderDetails += `Please prepare my dishes fresh! Thank you!`;

    return encodeURIComponent(orderDetails);
  };

  const handleSendToWhatsAppReceipt = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${getWhatsAppReceiptMessage()}`, '_blank');
  };

  const handlePrintReceipt = () => {
    // Basic structural receipt print popup
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Spark Cafe Order Receipt ${orderId}</title>
            <style>
              body { font-family: monospace; padding: 20px; color: #111; max-width: 400px; margin: auto; }
              .logo { text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 2px; letter-spacing: 2px;}
              .sublogo { text-align: center; font-size: 10px; margin-bottom: 20px; color: #666; }
              .divider { border-bottom: 1px dashed #666; padding-bottom: 10px; margin-bottom: 10px; }
              .item { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px; }
              .customs { font-size: 11px; color: #555; padding-left: 20px; margin-bottom: 10px; }
              .total { font-weight: bold; font-size: 15px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed #666; }
              .center { text-align: center; margin-top: 30px; font-size: 11px; color: #555; }
            </style>
          </head>
          <body>
            <div class="logo">S P A R K</div>
            <div class="sublogo">Specialty Gastronomy & Kitchen</div>
            <div class="divider">
              <div><strong>ORDER ID:</strong> ${orderId}</div>
              <div><strong>DATE:</strong> ${new Date().toLocaleDateString()}</div>
              <div><strong>CUSTOMER:</strong> ${fullName}</div>
              <div><strong>SERVICE TYPE:</strong> ${orderType.toUpperCase()}</div>
              <div><strong>FATE:</strong> APPROVED SECURE PREPAID</div>
            </div>
            <div class="divider">
              ${cart.map(item => `
                <div class="item">
                  <span>${item.quantity}x ${item.menuItem.name}</span>
                  <span>$${item.itemTotal.toFixed(2)}</span>
                </div>
                <div class="customs">
                  ${Object.keys(item.customizations).map(opt => `<div>• ${opt}: ${item.customizations[opt].value}</div>`).join('')}
                  ${item.notes ? `<div>Note: ${item.notes}</div>` : ''}
                </div>
              `).join('')}
            </div>
            <div class="item">
              <span>Cart Subtotal:</span>
              <span>$${getCartSubtotal().toFixed(2)}</span>
            </div>
            ${orderType === 'delivery' ? `
            <div class="item">
              <span>Courier Delivery:</span>
              <span>$${getDeliveryFee().toFixed(2)}</span>
            </div>` : ''}
            <div class="item total">
              <span>TOTAL PAID:</span>
              <span>$${getOrderTotal().toFixed(2)}</span>
            </div>
            <div class="center">
              Our culinary team is already preparing your order fresh!<br>
              Show this voucher/receipt at our pickup counters or watch for your courier delivery package.<br>
              <strong>Complimentary Private Parking available.</strong><br>
              Thank you for dining at Spark!
            </div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleCloseEntireOrderSystem = () => {
    setIsOpen(false);
    onClearCart();
    setActiveStep('cart');
  };

  return (
    <>
      {/* PERSISTENT FLOATING CART TRIGGER BAR */}
      <AnimatePresence>
        {cart.length > 0 && !isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            onClick={() => {
              setActiveStep('cart');
              setIsOpen(true);
            }}
            className="fixed bottom-6 right-6 z-40 bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-[0.15em] py-4.5 px-6 rounded-none shadow-2xl flex items-center gap-3 text-xs transition-all duration-300 border border-[#C1A27A] hover:border-white cursor-pointer"
            id="floating-cart-btn"
          >
            <ShoppingBag className="w-4 h-4 animate-bounce" />
            <span>Active Order Cart ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
            <span className="bg-[#121212]/15 px-2 py-0.5 ml-1 text-[10px] text-cafe-dark-950 border border-current-10 font-black">
              ${getCartSubtotal().toFixed(2)}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* FULL-STAGED ONLINE ORDER SELECTION CUSTOMIZER MODAL */}
      <AnimatePresence>
        {activeCustomizerItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark backing overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCustomizerItem(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />

            {/* Content box */}
            <motion.div
              initial={{ scale: 0.98, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.98, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-cafe-dark-950 border border-white/10 rounded-none overflow-hidden z-10 shadow-2xl max-h-[90vh] flex flex-col font-sans"
              id="item-customizer-panel"
            >
              {/* Product header summary */}
              <div className="relative aspect-video sm:aspect-[21/9] overflow-hidden shrink-0 border-b border-white/5">
                <img
                  referrerPolicy="no-referrer"
                  src={activeCustomizerItem.image}
                  alt={activeCustomizerItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveCustomizerItem(null)}
                  className="absolute top-4 right-4 bg-cafe-dark-950 border border-white/10 text-stone-300 hover:text-white p-2.5 rounded-none backdrop-blur-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-cafe-dark-950 to-transparent h-2/3" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] uppercase font-bold text-brand-gold-500 tracking-[0.25em]">Customize order</span>
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-white mt-1">{activeCustomizerItem.name}</h3>
                  <p className="font-sans text-xs text-stone-400 font-light mt-2 max-w-xl line-clamp-1">{activeCustomizerItem.description}</p>
                </div>
              </div>

              {/* Scrollable scroll panel options */}
              <div className="p-6 overflow-y-auto space-y-6 flex-grow max-h-[50vh]">
                {CUSTOM_OPTIONS_MAPPING[activeCustomizerItem.category]?.map((customField) => (
                  <div key={customField.name} className="space-y-3.5 border-b border-white/5 pb-5 last:border-0 last:pb-0">
                    <div className="flex justify-between items-center">
                      <h4 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-[#C1A27A]">
                        {customField.name}
                      </h4>
                      <span className="text-[9px] text-stone-500 font-mono uppercase tracking-wide">
                        {customField.type === 'single' ? 'Select 1 option' : 'Choose multiple'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {customField.options.map((opt) => {
                        const isSelectedSingle = selectedSingles[customField.name]?.label === opt.label;
                        const isSelectedMultiple = selectedMultiples[customField.name]?.some(x => x.label === opt.label);
                        const isActive = customField.type === 'single' ? isSelectedSingle : isSelectedMultiple;

                        return (
                          <button
                            key={opt.label}
                            onClick={() => {
                              if (customField.type === 'single') {
                                handleToggleSingle(customField.name, opt);
                              } else {
                                handleToggleMultiple(customField.name, opt);
                              }
                            }}
                            className={`py-3.5 px-4.5 rounded-none text-xs font-sans text-left border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                              isActive
                                ? 'bg-brand-gold-500/10 border-brand-gold-500 text-brand-gold-500 font-semibold'
                                : 'bg-[#121212] hover:bg-white/5 border-white/5 text-stone-400'
                            }`}
                          >
                            <span className="font-medium">{opt.label}</span>
                            <span className={`text-[10px] ${isActive ? 'text-brand-gold-400 font-bold' : 'text-stone-500'}`}>
                              {opt.price === 0 ? 'Included' : `+$${opt.price.toFixed(2)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Specific custom notes or goals */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold">
                    Special Preparation Notes
                  </label>
                  <textarea
                    placeholder="e.g. oat milk extra hot, light ice, dressing on the side, well-done brioche bun..."
                    value={customizerNotes}
                    onChange={(e) => setCustomizerNotes(e.target.value)}
                    rows={2.5}
                    className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3.5 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500 placeholder-stone-600 leading-relaxed"
                  />
                </div>
              </div>

              {/* Action purchase bar */}
              <div className="p-6 bg-cafe-dark-900/40 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-5 shrink-0">
                {/* Quantity adjustments */}
                <div className="flex items-center gap-4 bg-cafe-dark-950 border border-white/10 p-2 select-none w-full sm:w-auto justify-between sm:justify-start">
                  <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold pl-2">Quantity</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setCustomizerQty(Math.max(1, customizerQty - 1))}
                      className="p-2 text-stone-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-serif italic text-base text-white w-6 text-center font-bold">
                      {customizerQty}
                    </span>
                    <button
                      onClick={() => setCustomizerQty(customizerQty + 1)}
                      className="p-2 text-stone-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Submit action button */}
                <button
                  onClick={handleConfirmAddToCart}
                  className="w-full sm:flex-grow bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-4.5 rounded-none transition-all duration-300 text-xs flex items-center justify-center gap-2 border border-[#C1A27A] hover:border-white cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    Add to Order • ${(getCustomizerTotalUnitPrice() * customizerQty).toFixed(2)}
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PERSISTENT ELEGANT ORDER DRAWER & CHECKOUT SYSTEM */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Blurring backdrop and click close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (activeStep !== 'receipt' && activeStep !== 'payment') {
                  setIsOpen(false);
                }
              }}
              className="absolute inset-0 bg-black/85 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.35 }}
                className="w-screen max-w-md bg-cafe-dark-950 border-l border-white/10 shadow-2xl flex flex-col h-full font-sans"
              >
                {/* Header Drawer */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-cafe-dark-900/20 shrink-0">
                  <div>
                    <h3 className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-[#C1A27A]">
                      Spark Dining Online
                    </h3>
                    <p className="text-[10px] text-stone-500 font-sans uppercase tracking-widest mt-0.5">
                      {activeStep === 'cart' && 'My Active Selections'}
                      {activeStep === 'details' && 'Pickup / Delivery Details'}
                      {activeStep === 'payment' && 'Secure Encrypted checkout'}
                      {activeStep === 'receipt' && 'Order receipt pass authorized'}
                    </p>
                  </div>
                  {activeStep !== 'receipt' && activeStep !== 'payment' && (
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 border border-white/5 hover:border-white/20 text-stone-400 hover:text-white rounded-none cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Progress Indicators */}
                {activeStep !== 'receipt' && (
                  <div className="grid grid-cols-3 bg-cafe-dark-950 border-b border-white/5 text-[9px] font-sans font-bold uppercase tracking-widest shrink-0 text-center select-none">
                    <button 
                      onClick={() => activeStep !== 'payment' && setActiveStep('cart')}
                      className={`py-3 border-r border-white/5 transition-colors ${activeStep === 'cart' ? 'bg-[#C1A27A] text-cafe-dark-950' : 'text-stone-400 hover:text-stone-200'}`}
                    >
                      1. Cart
                    </button>
                    <button 
                      onClick={() => activeStep === 'payment' && setActiveStep('details')}
                      className={`py-3 border-r border-white/5 transition-colors ${activeStep === 'details' ? 'bg-[#C1A27A] text-cafe-dark-950' : 'text-stone-400 hover:text-stone-200'}`}
                    >
                      2. Service
                    </button>
                    <div className={`py-3 transition-colors ${activeStep === 'payment' ? 'bg-[#C1A27A] text-cafe-dark-950' : 'text-stone-500'}`}>
                      3. Pay
                    </div>
                  </div>
                )}

                {/* BODY CONTAINER (SCROLLABLE) */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  
                  {/* STEP 1: CART DISPLAY */}
                  {activeStep === 'cart' && (
                    <div className="space-y-5 h-full flex flex-col justify-between">
                      <div className="space-y-4 flex-grow overflow-y-auto max-h-[55vh]">
                        {cart.length > 0 ? (
                          cart.map((item) => (
                            <div
                              key={item.id}
                              className="p-4.5 bg-cafe-dark-900 border border-white/5 rounded-none space-y-3"
                            >
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex gap-3">
                                  <img
                                    referrerPolicy="no-referrer"
                                    src={item.menuItem.image}
                                    alt={item.menuItem.name}
                                    className="w-12 h-12 rounded-none object-cover shrink-0 border border-white/15"
                                  />
                                  <div>
                                    <h4 className="font-serif italic text-base text-white">{item.menuItem.name}</h4>
                                    <span className="text-[10px] text-brand-gold-500 font-mono mt-0.5 inline-block font-semibold">
                                      {item.menuItem.price} each
                                    </span>
                                  </div>
                                </div>
                                <span className="font-mono text-sm text-stone-200 font-bold shrink-0">
                                  ${item.itemTotal.toFixed(2)}
                                </span>
                              </div>

                              {/* Custom choices display */}
                              {Object.keys(item.customizations).length > 0 && (
                                <div className="p-2.5 bg-cafe-dark-950 border border-white/5 text-[10px] font-sans font-light text-stone-400 space-y-1">
                                  {Object.keys(item.customizations).map(opt => (
                                    <div key={opt} className="flex justify-between">
                                      <span>{opt}:</span>
                                      <span className="text-stone-300 font-normal uppercase tracking-wider">{item.customizations[opt].value}</span>
                                    </div>
                                  ))}
                                  {item.notes && (
                                    <div className="border-t border-white/5 mt-1.5 pt-1 text-stone-500 italic">
                                      *Note: {item.notes}
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Operations: Add/minus quantity and remove */}
                              <div className="flex justify-between items-center pt-2.5 border-t border-white/5 select-none">
                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="text-[10px] text-stone-500 hover:text-red-400 font-sans uppercase tracking-widest cursor-pointer"
                                >
                                  Remove
                                </button>

                                <div className="flex items-center gap-3 bg-cafe-dark-950 border border-white/5 px-2 py-0.5">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                    className="p-1 text-stone-400 hover:text-white transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="font-serif italic text-xs text-white w-4 text-center font-bold">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 text-stone-400 hover:text-white transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-24 border border-dashed border-white/5">
                            <ShoppingBag className="w-10 h-10 text-stone-600 mx-auto mb-4" />
                            <p className="font-sans text-xs text-stone-400 uppercase tracking-widest font-light">
                              Your shopping cart is empty
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Summary Pricing inside Cart tab */}
                      {cart.length > 0 && (
                        <div className="space-y-4 pt-5 border-t border-white/5">
                          {/* Deliver/Pickup high level tabs */}
                          <div className="flex border border-white/10 select-none">
                            <button
                              onClick={() => setOrderType('pickup')}
                              className={`flex-1 py-3 font-sans text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer ${orderType === 'pickup' ? 'bg-[#121212] text-brand-gold-500 border border-brand-gold-500/30' : 'text-stone-400 hover:text-stone-200 bg-transparent'}`}
                            >
                              In-Cafe Pickup
                            </button>
                            <button
                              onClick={() => setOrderType('delivery')}
                              className={`flex-1 py-3 font-sans text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer ${orderType === 'delivery' ? 'bg-[#121212] text-brand-gold-500 border border-brand-gold-500/30' : 'text-stone-400 hover:text-stone-200 bg-transparent'}`}
                            >
                              Courier Delivery
                            </button>
                          </div>

                          <div className="space-y-2.5 font-sans font-light text-slate-400 text-xs">
                            <div className="flex justify-between">
                              <span>Culinary Subtotal:</span>
                              <span className="font-mono text-stone-200 font-bold">${getCartSubtotal().toFixed(2)}</span>
                            </div>
                            {orderType === 'delivery' && (
                              <div className="flex justify-between text-stone-400">
                                <span>Courier Dispatch Fee:</span>
                                <span className="font-mono text-stone-200 font-bold">+${getDeliveryFee().toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between items-center text-sm text-white pt-2.5 border-t border-white/5 font-bold">
                              <span className="uppercase tracking-widest text-[#C1A27A]">Est. Grand Total</span>
                              <span className="font-serif italic text-xl text-[#C1A27A]">${getOrderTotal().toFixed(2)}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStep('details')}
                            className="w-full bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-4 rounded-none transition-all duration-300 flex items-center justify-center gap-2 text-xs cursor-pointer border border-[#C1A27A] hover:border-white"
                          >
                            <span>Enter Customer & Service Details</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* STEP 2: DETAILS PARAMETERS */}
                  {activeStep === 'details' && (
                    <div className="space-y-6">
                      <div className="space-y-5">
                        <h4 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-[#C1A27A] border-b border-white/5 pb-2.5">
                          1. Personal Ledger Contacts
                        </h4>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                              Your Full Name *
                            </label>
                            <div className="relative">
                              <User className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-stone-500" />
                              <input
                                type="text"
                                placeholder="e.g. Sterling Archer"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                Phone/WhatsApp *
                              </label>
                              <div className="relative">
                                <Phone className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-stone-500" />
                                <input
                                  type="tel"
                                  placeholder="+1 (555) 000-0000"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                Email Address *
                              </label>
                              <div className="relative">
                                <Mail className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-stone-500" />
                                <input
                                  type="email"
                                  placeholder="name@domain.com"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Conditional Display of Service parameters */}
                      <div className="space-y-4 pt-2">
                        {orderType === 'delivery' ? (
                          <div className="space-y-4">
                            <h4 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-[#C1A27A] border-b border-white/5 pb-2.5">
                              2. Courier Dispatch Coordinates
                            </h4>
                            
                            <div className="space-y-4">
                              <div>
                                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                  Deliver Street Address *
                                </label>
                                <div className="relative">
                                  <MapPin className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-stone-500" />
                                  <input
                                    type="text"
                                    placeholder="e.g. 154 Westminster Ave"
                                    value={streetAddress}
                                    onChange={(e) => setStreetAddress(e.target.value)}
                                    className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                  Apt / Suite / Gate Code (Optional)
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. Suite 4C, Buzzer #204"
                                  value={unitApt}
                                  onChange={(e) => setUnitApt(e.target.value)}
                                  className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                  Courier Drop-off Instructions
                                </label>
                                <textarea
                                  placeholder="e.g. leave on front porch steps, ring security bell, etc."
                                  value={deliveryNotes}
                                  onChange={(e) => setDeliveryNotes(e.target.value)}
                                  rows={2}
                                  className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3.5 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <h4 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-[#C1A27A] border-b border-white/5 pb-2.5">
                              2. Patron Pickup Configuration
                            </h4>

                            <div className="space-y-4">
                              <div>
                                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">
                                  Estimated Pickup Time
                                </label>
                                <div className="relative">
                                  <Clock className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-stone-500" />
                                  <select
                                    value={pickupTime}
                                    onChange={(e) => setPickupTime(e.target.value)}
                                    className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500 appearance-none h-[42px]"
                                  >
                                    <option value="ASAP (15-20 Min)">As Soon As Possible (15-20 Mins)</option>
                                    <option value="In 30 Minutes">In 30 Minutes</option>
                                    <option value="In 45 Minutes">In 45 Minutes</option>
                                    <option value="In 1 Hour">In 1 Hour</option>
                                    <option value="In 2 Hours">In 2 Hours</option>
                                  </select>
                                </div>
                              </div>

                              {/* Curbside Pickup Toggle taking advantage of the custom parking lot */}
                              <div className="p-4 bg-cafe-dark-900 border border-white/5 space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2.5">
                                    <Car className="w-4 h-4 text-brand-gold-500" />
                                    <span className="text-xs font-serif italic text-white font-semibold">Prestige Car Curbside Pickup</span>
                                  </div>
                                  <input
                                    type="checkbox"
                                    checked={curbsidePickup}
                                    onChange={(e) => setCurbsidePickup(e.target.checked)}
                                    className="w-4 h-4 accent-[#C1A27A] cursor-pointer"
                                  />
                                </div>
                                <p className="text-[10px] text-stone-400 leading-relaxed font-light">
                                  Enable curbside pickup inside our secure patron parking lot. Our staff will hand off the package directly to your window of chosen car!
                                </p>

                                {curbsidePickup && (
                                  <div className="pt-2">
                                    <label className="block text-[9px] uppercase tracking-widest text-stone-500 font-bold mb-1.5">
                                      Car Model, Color & License Plate *
                                    </label>
                                    <input
                                      type="text"
                                      placeholder="e.g. Silver BMW i8, Plate: SPARK-1"
                                      value={carInfo}
                                      onChange={(e) => setCarInfo(e.target.value)}
                                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-2.5 px-3.5 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {formErrors.length > 0 && (
                        <div className="p-4 bg-red-950/40 border border-red-900/50 text-red-400 text-xs font-sans leading-relaxed space-y-1 rounded-none flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <div>
                            {formErrors.map((err, idx) => (
                              <div key={idx}>{err}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Navigation controls */}
                      <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setActiveStep('cart')}
                          className="py-4 text-center border border-white/10 text-stone-300 hover:text-white rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                        >
                          Back to Cart
                        </button>
                        <button
                          onClick={handleProceedToPayment}
                          className="py-4 text-center bg-[#C1A27A] hover:bg-white text-cafe-dark-950 rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer border border-[#C1A27A] hover:border-white"
                        >
                          Proceed to Payment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: SECURE CHECKOUT & CREDIT CARD */}
                  {activeStep === 'payment' && (
                    <div className="space-y-6">
                      
                      {/* Secure merchant headers */}
                      <div className="bg-cafe-dark-900/60 p-4 border border-white/5 flex gap-3 h-fit items-start">
                        <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 pt-0.5" />
                        <div>
                          <h4 className="font-sans font-bold text-[10px] uppercase tracking-wider text-emerald-400">Secure AES-256 Vault</h4>
                          <p className="font-sans text-[10px] text-stone-500 mt-1 leading-relaxed font-light">
                            Your payment credentials are fully encrypted and securely tokenized. Spark Resto & Lounge will never log raw financial attributes.
                          </p>
                        </div>
                      </div>

                      {/* HIGH-FIDELITY INTERACTIVE ROTATING CREDIT CARD COMPONENT */}
                      <div className="relative h-44 w-full perspective-1000 select-none">
                        <motion.div
                          animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                          transition={{ duration: 0.6 }}
                          className="relative w-full h-full preserve-3d cursor-pointer"
                          onClick={() => setIsCardFlipped(!isCardFlipped)}
                        >
                          {/* Front Side of Card */}
                          <div className="absolute inset-0 backface-hidden w-full h-full bg-gradient-to-tr from-brand-gold-700/90 via-[#C1A27A]/95 to-brand-gold-600/90 p-5 rounded-none shadow-xl flex flex-col justify-between font-mono text-cafe-dark-950">
                            {/* Card Header */}
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] tracking-widest font-bold font-sans uppercase">Spark Vault Card</span>
                              <CreditCard className="w-6 h-6 shrink-0" />
                            </div>

                            {/* Card Chip Placeholder */}
                            <div className="w-8 h-6 bg-amber-200/50 rounded-md border border-amber-300/30 shadow-inner" />

                            {/* Card Number */}
                            <div className="text-sm sm:text-base tracking-widest text-[#121212] font-semibold text-center mt-2">
                              {cardNumber || '•••• •••• •••• ••••'}
                            </div>

                            {/* Card Footer */}
                            <div className="flex justify-between items-end text-[10px]">
                              <div>
                                <span className="block text-[8px] text-cafe-dark-950/70 font-sans uppercase tracking-widest">Cardholder Name</span>
                                <span className="font-bold tracking-wide uppercase">{cardName || 'YOUR FULL NAME'}</span>
                              </div>
                              <div className="text-right">
                                <span className="block text-[8px] text-cafe-dark-950/70 font-sans uppercase tracking-widest">Expires</span>
                                <span className="font-bold">{cardExpiry || 'MM/YY'}</span>
                              </div>
                            </div>
                          </div>

                          {/* Back Side of Card (CSV) */}
                          <div 
                            className="absolute inset-0 backface-hidden w-full h-full bg-gradient-to-br from-stone-800 via-stone-900 to-black p-5 rounded-none shadow-xl flex flex-col justify-between font-mono text-white"
                            style={{ transform: 'rotateY(180deg)' }}
                          >
                            {/* Black magnetic stripe */}
                            <div className="w-full h-8 bg-black -mx-5 mt-2" />

                            {/* CVV Stripe */}
                            <div className="flex items-center justify-end gap-3 pr-2 pt-2">
                              <span className="text-[8px] text-stone-500 font-sans uppercase">Security Code CVV</span>
                              <div className="w-14 bg-white/10 px-3 py-1.5 text-right font-bold text-brand-gold-500 rounded-none border border-white/5 italic">
                                {cardCvv || '•••'}
                              </div>
                            </div>

                            {/* Simulated legal details */}
                            <div className="text-[8px] text-stone-600 leading-normal font-sans">
                              * Issued under encrypted authorization parameters by Spark Bistro Holding, private electronic key secure gateway.
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Payment Entry Form Fields */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-1.5">
                            Card Account Number *
                          </label>
                          <input
                            type="text"
                            placeholder="4000 1234 5678 9010"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            onFocus={() => setIsCardFlipped(false)}
                            className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-brand-gold-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-1.5">
                            Cardholder Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. STERLING ARCHER"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value.toUpperCase())}
                            onFocus={() => setIsCardFlipped(false)}
                            className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500 uppercase"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-1.5">
                              Expiry Date (MM/YY) *
                            </label>
                            <input
                              type="text"
                              placeholder="12/28"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              onFocus={() => setIsCardFlipped(false)}
                              className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-brand-gold-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-1.5">
                              CVV Pin Number *
                            </label>
                            <input
                              type="text"
                              maxLength={4}
                              placeholder="382"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                              onFocus={() => setIsCardFlipped(true)}
                              className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-mono text-white focus:outline-none focus:border-brand-gold-500"
                            />
                          </div>
                        </div>
                      </div>

                      {formErrors.length > 0 && (
                        <div className="p-4 bg-red-950/40 border border-red-900/50 text-red-400 text-xs font-sans leading-relaxed space-y-1 rounded-none flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <div>
                            {formErrors.map((err, idx) => (
                              <div key={idx}>{err}</div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* simulated checkout processing screen state */}
                      <AnimatePresence>
                        {isProcessingPayment && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-cafe-dark-950/98 absolute inset-0 z-20 p-6 flex flex-col items-center justify-center text-center space-y-5"
                          >
                            <div className="relative w-16 h-16">
                              {/* Glowing loader */}
                              <div className="absolute inset-0 rounded-full border-t border-brand-gold-500 border-r animate-spin" />
                              <ShoppingBag className="absolute inset-4 w-8 h-8 text-brand-gold-500 animate-pulse" />
                            </div>

                            <div className="space-y-2 max-w-xs">
                              <h4 className="font-serif italic text-lg text-white font-medium">Authorizing secure charge...</h4>
                              <p className="font-mono text-[10px] text-brand-gold-500 animate-pulse leading-normal">
                                {processingStatusMsg}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Navigation order confirmation actions */}
                      <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setActiveStep('details')}
                          className="py-4 text-center border border-white/10 text-stone-300 hover:text-white rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                        >
                          Back to Service
                        </button>
                        <button
                          onClick={handleProcessOrder}
                          className="py-4 text-center bg-[#C1A27A] hover:bg-white text-cafe-dark-950 rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer border border-[#C1A27A] hover:border-white"
                        >
                          Confirm Prepaid ${getOrderTotal().toFixed(2)}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: TRANSACTION COMPLETED RECEIPTS */}
                  {activeStep === 'receipt' && (
                    <div className="space-y-6 text-center py-4">
                      
                      {/* Success emblem */}
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="bg-emerald-500/10 p-4 border border-emerald-500/25 rounded-none text-emerald-500">
                          <CheckCircle2 className="w-10 h-10 animate-bounce" />
                        </div>
                        <h3 className="font-serif italic text-2xl text-white">Payment Authorized!</h3>
                        <p className="font-sans text-[10px] text-stone-400 uppercase tracking-widest max-w-xs">
                          Chef kitchen alerted securely. Prep in progress.
                        </p>
                      </div>

                      {/* Authentic vintage receipt card */}
                      <div className="bg-cafe-dark-900 border-2 border-dashed border-white/10 p-5 rounded-none text-left space-y-4 text-xs font-sans">
                        <div className="border-b border-white/5 pb-3">
                          <div className="flex justify-between font-bold text-[#C1A27A] uppercase tracking-widest">
                            <span>Spark District Registry</span>
                            <span>Invoice Approved</span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-y-1 font-sans text-[10px] text-stone-400 font-light uppercase tracking-wider">
                            <div>Invoice ID: <span className="font-semibold text-stone-200">{orderId}</span></div>
                            <div>Date: <span className="font-semibold text-stone-200">{new Date().toLocaleDateString()}</span></div>
                            <div>Type: <span className="font-semibold text-brand-gold-500">{orderType.toUpperCase()}</span></div>
                            <div>Patron: <span className="font-semibold text-stone-200">{fullName}</span></div>
                          </div>
                        </div>

                        {/* Order list items summary */}
                        <div className="space-y-2 border-b border-white/5 pb-3 max-h-[140px] overflow-y-auto pr-2">
                          {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-start text-xs font-light">
                              <div>
                                <span className="font-bold text-stone-300 mr-2">{item.quantity}x</span>
                                <span className="text-stone-300">{item.menuItem.name}</span>
                                {Object.keys(item.customizations).length > 0 && (
                                  <span className="block text-[10px] text-stone-500 italic uppercase">
                                    ({Object.keys(item.customizations).map(k => item.customizations[k].value).join(', ')})
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-stone-300 font-bold">${item.itemTotal.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        {/* Total items paid */}
                        <div className="space-y-1.5 text-xs font-light font-sans text-stone-400">
                          <div className="flex justify-between">
                            <span>Cart Subtotal:</span>
                            <span>${getCartSubtotal().toFixed(2)}</span>
                          </div>
                          {orderType === 'delivery' && (
                            <div className="flex justify-between text-stone-400">
                              <span>Courier Dispatch:</span>
                              <span>${getDeliveryFee().toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center text-sm font-bold text-white pt-2.5 border-t border-white/5">
                            <span className="uppercase tracking-widest text-brand-gold-500">Amount Prepaid Securely</span>
                            <span className="font-serif italic text-lg text-brand-gold-500">${getOrderTotal().toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Curbside entry note */}
                      {orderType === 'pickup' && curbsidePickup && (
                        <div className="bg-cafe-dark-900/60 p-4 border border-white/5 text-left flex gap-3 h-fit items-start">
                          <Car className="w-5 h-5 text-[#C1A27A] shrink-0" />
                          <div>
                            <span className="block text-[8px] uppercase tracking-widest font-bold text-[#C1A27A]">Curbside Delivery Lot Notice</span>
                            <p className="font-sans text-[10px] text-stone-400 mt-1 leading-relaxed font-light">
                              Pull into our private parking lot in Spark District. Our servers will monitor your arriving vehicle description (<strong className="text-stone-200">{carInfo}</strong>) and approach your window with fresh packages.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Receipt actions: Print, WhatsApp Chef kitchen logs, or close */}
                      <div className="space-y-3.5 pt-4">
                        <button
                          onClick={handleSendToWhatsAppReceipt}
                          className="w-full bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-4.5 rounded-none transition-all duration-300 flex items-center justify-center gap-2 text-xs cursor-pointer border border-[#C1A27A] hover:border-white"
                        >
                          Send Receipt To WhatsApp
                        </button>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            onClick={handlePrintReceipt}
                            className="py-4 text-center border border-white/10 text-stone-300 hover:text-white rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2"
                          >
                            <Download className="w-3.5 h-3.5 text-brand-gold-400" /> Print Voucher
                          </button>
                          <button
                            onClick={handleCloseEntireOrderSystem}
                            className="bg-[#121212] hover:bg-white/5 border border-white/5 py-4 text-center text-brand-gold-500 font-sans font-bold text-[10px] uppercase tracking-widest rounded-none transition-colors cursor-pointer"
                          >
                            Finalize Order
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
