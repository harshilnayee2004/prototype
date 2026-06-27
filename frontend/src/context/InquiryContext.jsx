'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUserRole } from './UserRoleContext';
import { apiFetch } from '../utils/api';

const InquiryContext = createContext();

export function InquiryProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState([]);
  const { user } = useUserRole();

  // Load cart items and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('yash_inquiry_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }

    const savedWishlist = localStorage.getItem('yash_wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Error loading wishlist:', e);
      }
    }
  }, []);

  // Save cart items to localStorage on change
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('yash_inquiry_cart', JSON.stringify(items));
  };

  // Save wishlist items to localStorage on change
  const saveWishlist = (items) => {
    setWishlistItems(items);
    localStorage.setItem('yash_wishlist', JSON.stringify(items));
  };

  const addToCart = (product) => {
    if (cartItems.length >= 100) {
      alert('You have reached the B2B limit of 100 items per inquiry. Please submit this batch or remove some items before adding more.');
      return false;
    }

    if (cartItems.some(item => item.sku === product.sku)) {
      return true; // Already in cart
    }

    const updated = [...cartItems, {
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      weight: product.weight,
      purity: product.purity || '22KT',
      metalType: product.metalType,
      thumbnail: product.media?.images?.[0] || product.thumbnail || '/images/media__1781595410539.jpg'
    }];
    saveCart(updated);
    return true;
  };

  const removeFromCart = (sku) => {
    const updated = cartItems.filter(item => item.sku !== sku);
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const isItemInCart = (sku) => {
    return cartItems.some(item => item.sku === sku);
  };

  const toggleWishlist = (product) => {
    const exists = wishlistItems.some(item => item.sku === product.sku);
    let updated;
    if (exists) {
      updated = wishlistItems.filter(item => item.sku !== product.sku);
    } else {
      updated = [...wishlistItems, {
        sku: product.sku,
        slug: product.slug,
        name: product.name,
        weight: product.weight,
        purity: product.purity || '22KT',
        metalType: product.metalType,
        thumbnail: product.media?.images?.[0] || product.thumbnail || '/images/media__1781595410539.jpg'
      }];
    }
    saveWishlist(updated);
  };

  const isInWishlist = (sku) => {
    return wishlistItems.some(item => item.sku === sku);
  };

  const submitWhatsAppInquiry = async () => {
    if (cartItems.length === 0) return;

    try {
      // 1. Submit Inquiry to database API to log record
      const res = await apiFetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?._id || 'guest-user-id',
          products: cartItems.map(item => ({
            sku: item.sku,
            name: item.name,
            weight: item.weight,
            purity: item.purity
          })),
          totalProductsCount: cartItems.length,
          totalEstimatedWeight: parseFloat(cartItems.reduce((acc, item) => acc + item.weight, 0).toFixed(1))
        })
      });

      if (res.ok) {
        console.log('Inquiry logged successfully in database.');
      }
    } catch (err) {
      console.log('Error logging inquiry (fallback to direct WhatsApp messaging):', err);
    }

    // 2. Generate WhatsApp Text Format
    const whatsappNum = '919664856004'; // Yash Ornaments number
    const dealerName = user?.name || 'Guest Dealer';
    const company = user?.companyName || 'B2B Retailer Co.';
    const totalWeight = cartItems.reduce((acc, item) => acc + item.weight, 0).toFixed(1);
    
    let text = `Hello Yash Ornaments,\n\n`;
    text += `*Dealer Name:* ${dealerName}\n`;
    text += `*Company:* ${company}\n\n`;
    text += `*Interested Products:* \n`;

    cartItems.forEach((item, index) => {
      const productUrl = `${window.location.origin}/product/${item.slug}`;
      text += `${index + 1}. *${item.sku}* - ${item.name} (${item.purity}, ${item.weight}g)\n`;
      text += `   Link: ${productUrl}\n`;
      if (item.thumbnail && !item.thumbnail.startsWith('/')) {
        text += `   Image: ${item.thumbnail}\n`;
      }
      text += `\n`;
    });

    text += `*Total Selected Products:* ${cartItems.length}\n`;
    text += `*Total Estimated Weight:* ${totalWeight} grams\n\n`;
    text += `Please share bulk pricing quotes and delivery times.\nThank You.`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;
    
    // Clear cart upon submission for clean flow
    clearCart();
    setCartOpen(false);

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <InquiryContext.Provider
      value={{
        cartItems,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        clearCart,
        isItemInCart,
        submitWhatsAppInquiry,
        wishlistItems,
        toggleWishlist,
        isInWishlist
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error('useInquiry must be used within an InquiryProvider');
  }
  return context;
}
