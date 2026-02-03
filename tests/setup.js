// Jest setup file
import '@testing-library/jest-dom';

// Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      {
        id: 1,
        title: 'Test Product',
        price: 100,
        category: 'test',
        image: 'test.jpg',
        rating: { rate: 4.5, count: 100 }
      }
    ]),
    ok: true
  })
);