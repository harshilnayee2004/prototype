// frontend/src/data/mockInquiries.js
import { MOCK_PRODUCTS } from './mockProducts';
import { MOCK_DEALERS } from './mockDealers';

function generateInquiries() {
  const approvedDealers = MOCK_DEALERS.filter(d => d.status === 'Approved');
  const inquiries = [];
  const statuses = ['New', 'Seen', 'Replied', 'Closed'];
  const statusWeights = [0.4, 0.3, 0.2, 0.1];

  function weightedRandom(items, weights) {
    const r = Math.random();
    let cumulative = 0;
    for (let i = 0; i < items.length; i++) {
      cumulative += weights[i];
      if (r <= cumulative) return items[i];
    }
    return items[items.length - 1];
  }

  for (let i = 1; i <= 50; i++) {
    const dealer = approvedDealers[Math.floor(Math.random() * approvedDealers.length)];
    const itemCount = 3 + Math.floor(Math.random() * 12);
    const selectedProducts = [];
    const usedIndexes = new Set();
    while (selectedProducts.length < itemCount) {
      const idx = Math.floor(Math.random() * MOCK_PRODUCTS.length);
      if (!usedIndexes.has(idx)) {
        usedIndexes.add(idx);
        selectedProducts.push(MOCK_PRODUCTS[idx]);
      }
    }
    const totalWeight = selectedProducts.reduce((sum, p) => sum + p.weight, 0);
    const daysAgo = Math.floor(Math.random() * 60);
    const createdAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

    const trackingDevices = ['Mobile', 'Mobile', 'Mobile', 'Desktop', 'Tablet'];
    const trackingBrowsers = ['Chrome', 'Chrome', 'Safari', 'Firefox', 'Edge'];

    inquiries.push({
      _id: `inq_${i}`,
      userId: {
        _id: dealer._id,
        name: dealer.name,
        companyName: dealer.companyName,
        email: dealer.email,
        mobile: dealer.mobile,
        city: dealer.city,
        state: dealer.state
      },
      products: selectedProducts.map(p => ({
        productId: p._id,
        sku: p.sku,
        name: p.name,
        purity: p.purity,
        metalType: p.metalType,
        weight: p.weight,
        thumbnail: p.media.images[0]
      })),
      totalProductsCount: itemCount,
      totalEstimatedWeight: parseFloat(totalWeight.toFixed(1)),
      status: weightedRandom(statuses, statusWeights),
      whatsappSent: true,
      tracking: {
        ip: `${Math.floor(Math.random() * 223) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        device: trackingDevices[Math.floor(Math.random() * trackingDevices.length)],
        browser: trackingBrowsers[Math.floor(Math.random() * trackingBrowsers.length)]
      },
      createdAt
    });
  }

  // Sort inquiries by date desc
  return inquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export const MOCK_INQUIRIES = generateInquiries();
