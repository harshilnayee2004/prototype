// frontend/src/data/mockAccessRequests.js
import { MOCK_DEALERS } from './mockDealers';
import { MOCK_CATEGORIES } from './mockProducts';

function generateAccessRequests() {
  const requests = [];
  const lockedCategories = MOCK_CATEGORIES.filter(c => c.isLocked);
  
  // Statuses: 12 Approved, 5 Pending, 3 Rejected
  const statuses = [
    ...Array(12).fill('Approved'),
    ...Array(5).fill('Pending'),
    ...Array(3).fill('Rejected')
  ];

  for (let i = 0; i < 20; i++) {
    const dealer = MOCK_DEALERS[i % MOCK_DEALERS.length];
    const category = lockedCategories[i % lockedCategories.length];
    const status = statuses[i];
    const daysAgo = Math.floor(Math.random() * 45) + 1;
    const requestedAt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

    requests.push({
      _id: `req_${i + 1}`,
      userId: {
        _id: dealer._id,
        name: dealer.name,
        companyName: dealer.companyName,
        email: dealer.email,
        mobile: dealer.mobile,
        city: dealer.city,
        state: dealer.state
      },
      categoryId: {
        _id: category._id,
        name: category.name,
        slug: category.slug,
        isLocked: category.isLocked
      },
      approved: status === 'Approved',
      status,
      requestedAt,
      updatedAt: requestedAt
    });
  }

  return requests.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt));
}

export const MOCK_ACCESS_REQUESTS = generateAccessRequests();
