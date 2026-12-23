export const cases = [
  { name: 'valid', code: 'SAVE20', shows: 'You saved ₹200' },
  { name: 'expired', code: 'DIWALI24', shows: 'Expired on 5 November' },
  { name: 'wrong-code', code: 'HELLO', shows: 'Code not found' },
  { name: 'cart-too-small', code: 'BIG500', shows: 'Add ₹1,000 more' },
  { name: 'already-used', code: 'WELCOME', shows: 'Already used' },
  { name: 'empty', code: '', shows: 'Enter a code first' },
  { name: 'slow-network', code: 'SAVE20', shows: 'Checking...',
    server: () => {} },
  { name: 'server-down', code: 'SAVE20', shows: 'Try again',
    server: (route) => route.fulfill({ status: 500 }) },
];
