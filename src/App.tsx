import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutAndSpaces from './components/AboutAndSpaces';
import ExperienceBuilder from './components/ExperienceBuilder';
import Testimonials from './components/Testimonials';
import ContactAndLocation from './components/ContactAndLocation';
import Footer from './components/Footer';
import OnlineOrderSystem, { OrderCartItem } from './components/OnlineOrderSystem';
import { MenuItem } from './types';

export default function App() {
  // Key state tracking selected menu items for the interactive Spark Visit Planner
  const [plannerItems, setPlannerItems] = useState<{ [id: string]: number }>({});

  // Online Ordering System States
  const [cart, setCart] = useState<OrderCartItem[]>([]);
  const [activeCustomizerItem, setActiveCustomizerItem] = useState<MenuItem | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);

  const handleAddToPlanner = (item: MenuItem) => {
    setPlannerItems((prev) => {
      const currentQty = prev[item.id] || 0;
      return {
        ...prev,
        [item.id]: currentQty + 1,
      };
    });
  };

  const handleIncreaseQty = (item: MenuItem) => {
    handleAddToPlanner(item);
  };

  const handleDecreaseQty = (id: string) => {
    setPlannerItems((prev) => {
      const currentQty = prev[id] || 0;
      if (currentQty <= 1) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: currentQty - 1,
      };
    });
  };

  const handleRemoveFromPlanner = (id: string) => {
    setPlannerItems((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleClearPlanner = () => {
    setPlannerItems({});
  };

  // Online Ordering handlers
  const handleAddItemToCart = (
    menuItem: MenuItem,
    quantity: number,
    customizations: any,
    notes: string
  ) => {
    // Generate a unique identifier key for this item + choices combo
    const customsKey = Object.keys(customizations)
      .map((k) => `${k}:${customizations[k].value}`)
      .join('|');
    const uniqueCartId = `${menuItem.id}-${customsKey}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === uniqueCartId);
      
      // Calculate single item cost (base + offsets)
      let singlePrice = parseFloat(menuItem.price.replace('$', '')) || 0;
      Object.keys(customizations).forEach((k) => {
        singlePrice += customizations[k].priceOffset || 0;
      });

      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          itemTotal: singlePrice * newQty,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: uniqueCartId,
            menuItem,
            quantity,
            customizations,
            notes,
            itemTotal: singlePrice * quantity,
          },
        ];
      }
    });
  };

  const handleUpdateCartQuantity = (id: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          // Recalculate single item price
          let singlePrice = parseFloat(item.menuItem.price.replace('$', '')) || 0;
          Object.keys(item.customizations).forEach((k) => {
            singlePrice += item.customizations[k].priceOffset || 0;
          });
          return {
            ...item,
            quantity,
            itemTotal: singlePrice * quantity,
          };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleTriggerOrderCustomizer = (item: MenuItem) => {
    setActiveCustomizerItem(item);
  };

  return (
    <div className="bg-cafe-dark-950 min-h-screen font-sans selection:bg-brand-gold-500 selection:text-cafe-dark-950 overflow-x-hidden antialiased">
      {/* Sticky elegant glass navigation */}
      <Header
        cartCount={cart.reduce((accum, item) => accum + item.quantity, 0)}
        onOpenCart={() => setOrderDrawerOpen(true)}
      />

      {/* Main content flow */}
      <main>
        {/* Parallax spotlight landing hero */}
        <Hero />

        {/* Menu showcasing Iced V60, Cheesecakes, Shisha setups, Wagyu & Truffle Eats */}
        <MenuSection
          onAddToPlanner={handleAddToPlanner}
          plannerCount={plannerItems}
          onOrderOnline={handleTriggerOrderCustomizer}
        />

        {/* Spatial Bento grid: Silent Study, Garden Terrace, Indoors, & built-in Desk Booker */}
        <AboutAndSpaces />

        {/* Interactive Experience Builder tab and price estimator card */}
        <ExperienceBuilder
          plannerItems={plannerItems}
          onIncreaseItem={handleIncreaseQty}
          onDecreaseItem={handleDecreaseQty}
          onRemoveItem={handleRemoveFromPlanner}
          onClearPlanner={handleClearPlanner}
        />

        {/* Verified Google reviews rating stars list */}
        <Testimonials />

        {/* Dynamic click phone dialers, holiday hours, address copying & Google Maps */}
        <ContactAndLocation />
      </main>

      {/* Online Ordering Cart overlay, Customizer modals, Payment Gateways & Receipt PDF printers */}
      <OnlineOrderSystem
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onAddItem={handleAddItemToCart}
        activeCustomizerItem={activeCustomizerItem}
        setActiveCustomizerItem={setActiveCustomizerItem}
        isOpen={orderDrawerOpen}
        setIsOpen={setOrderDrawerOpen}
      />

      {/* Footer copyright notes and quick index links */}
      <Footer />
    </div>
  );
}
