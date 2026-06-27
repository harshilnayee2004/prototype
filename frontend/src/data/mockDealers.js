// frontend/src/data/mockDealers.js

const DEALER_TEMPLATES = [
  { companyName: 'Patel Gold House', city: 'Surat', state: 'Gujarat', businessType: 'Wholesaler' },
  { companyName: 'Shree Krishna Jewellers', city: 'Jaipur', state: 'Rajasthan', businessType: 'Retailer' },
  { companyName: 'Mehta Bullion Traders', city: 'Mumbai', state: 'Maharashtra', businessType: 'Distributor' },
  { companyName: 'Royal Gem Palace', city: 'Delhi', state: 'Delhi', businessType: 'Retailer' },
  { companyName: 'Anand Jewels Pvt Ltd', city: 'Ahmedabad', state: 'Gujarat', businessType: 'Wholesaler' },
  { companyName: 'Lakshmi Gold Emporium', city: 'Chennai', state: 'Tamil Nadu', businessType: 'Retailer' },
  { companyName: 'Bharat Ornaments Co.', city: 'Kolkata', state: 'West Bengal', businessType: 'Distributor' },
  { companyName: 'Sona Chandi Bhandar', city: 'Rajkot', state: 'Gujarat', businessType: 'Wholesaler' },
  { companyName: 'Diamond Point Jewellers', city: 'Pune', state: 'Maharashtra', businessType: 'Retailer' },
  { companyName: 'Tirupati Gold Mart', city: 'Coimbatore', state: 'Tamil Nadu', businessType: 'Distributor' },
  { companyName: 'Balaji & Sons Jewellers', city: 'Madurai', state: 'Tamil Nadu', businessType: 'Retailer' },
  { companyName: 'Vikas Jewel Craft', city: 'Surat', state: 'Gujarat', businessType: 'Wholesaler' },
  { companyName: 'Rajputana Jewellery', city: 'Jodhpur', state: 'Rajasthan', businessType: 'Retailer' },
  { companyName: 'Riddhi Siddhi Bullion', city: 'Mumbai', state: 'Maharashtra', businessType: 'Wholesaler' },
  { companyName: 'Delhi Carat House', city: 'Delhi', state: 'Delhi', businessType: 'Retailer' },
  { companyName: 'Saraswati Jewellers', city: 'Varanasi', state: 'Uttar Pradesh', businessType: 'Retailer' },
  { companyName: 'Kalyan B2B Ornaments', city: 'Thrissur', state: 'Kerala', businessType: 'Distributor' },
  { companyName: 'Punjab Gold Palace', city: 'Ludhiana', state: 'Punjab', businessType: 'Wholesaler' },
  { companyName: 'Vaishnavi Jewels', city: 'Hyderabad', state: 'Telangana', businessType: 'Retailer' },
  { companyName: 'Mayur Gold Gallery', city: 'Indore', state: 'Madhya Pradesh', businessType: 'Wholesaler' },
  { companyName: 'Narayana Gem Traders', city: 'Bangalore', state: 'Karnataka', businessType: 'Distributor' },
  { companyName: 'Girish Chandra & Sons', city: 'Lucknow', state: 'Uttar Pradesh', businessType: 'Retailer' },
  { companyName: 'Apex Gold Bullion', city: 'Surat', state: 'Gujarat', businessType: 'Wholesaler' },
  { companyName: 'Siddhi Jewels', city: 'Baroda', state: 'Gujarat', businessType: 'Retailer' },
  { companyName: 'Gitanjali Wholesale', city: 'Mumbai', state: 'Maharashtra', businessType: 'Distributor' }
];

const CONTACT_NAMES = [
  'Harsh Patel', 'Rajesh Sharma', 'Amit Mehta', 'Sanjay Gupta', 'Pankaj Shah',
  'K. Srinivasan', 'Pradip Sen', 'Narendra Jadeja', 'Vijay Shinde', 'R. Subramanian',
  'M. Balaji', 'Vikas Choksi', 'Vikram Singh', 'Jignesh Vyas', 'Sudhir Verma',
  'Ramesh Mishra', 'K. G. Nair', 'Manpreet Singh', 'V. Reddy', 'Nitin Mahajan',
  'Ganesh Rao', 'Suresh Chandra', 'Hiren Vora', 'Dinesh Patel', 'Anil Deshmukh'
];

function generateMockDealers() {
  const dealers = [];
  
  // Always include the default test dealer
  dealers.push({
    _id: 'dealer_default',
    name: 'Test Dealer',
    companyName: 'Yash Test Showroom',
    email: 'dealer@yashornaments.com',
    mobile: '9876543210',
    city: 'Mumbai',
    state: 'Maharashtra',
    gstNumber: '27AAAAA1111A1Z1',
    businessType: 'Wholesaler',
    status: 'Approved',
    role: 'Dealer',
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
  });

  // Generate 24 additional dealers
  for (let i = 0; i < 24; i++) {
    const template = DEALER_TEMPLATES[i % DEALER_TEMPLATES.length];
    const contact = CONTACT_NAMES[i % CONTACT_NAMES.length];
    const hasGst = Math.random() > 0.3;
    const gstNumber = hasGst ? `${27 + (i % 8)}ABCDE${1000 + i}A${i % 10}Z${i % 5}` : '';
    
    // Status mix: 15 Approved, 6 Pending, 3 Rejected (including the default approved)
    let status = 'Approved';
    if (i >= 15 && i < 21) {
      status = 'Pending';
    } else if (i >= 21) {
      status = 'Rejected';
    }

    dealers.push({
      _id: `user_${i + 1}`,
      name: contact,
      companyName: template.companyName,
      email: `${template.companyName.toLowerCase().replace(/[^a-z0-9]+/g, '')}@yashornaments.com`,
      mobile: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
      city: template.city,
      state: template.state,
      gstNumber,
      businessType: template.businessType,
      status,
      role: 'Dealer',
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  return dealers;
}

export const MOCK_DEALERS = generateMockDealers();
