export const cases = [
  { name: 'valid', code: 'SAVE20', shows: 'You saved ₹200' },
  { name: 'expired', code: 'DIWALI24', shows: 'Expired on' },
  { name: 'wrong-code', code: 'HELLO', shows: 'Code not found' },
  { name: 'small-cart', code: 'BIG500', shows: 'Add ₹1,000' },
  { name: 'used', code: 'WELCOME', shows: 'Already used' },
  { name: 'empty', code: '', shows: 'Enter a code first' },
  { name: 'slow-network', code: 'SAVE20', shows: 'Checking...',
    server: () => {} },
  { name: 'server-down', code: 'SAVE20', shows: 'Try again',
    server: (route) => route.fulfill({ status: 500 }) },
];
