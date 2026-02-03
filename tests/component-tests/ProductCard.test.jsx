import { render, screen } from '@testing-library/react';
import ProductCard from '../../src/components/ProductCard';

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  category: 'electronics',
  image: 'test.jpg',
  rating: {
    rate: 4.5,
    count: 120
  }
};

describe('ProductCard Component', () => {
  it('renders product title', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
  });
  
  it('renders product price', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/\$99.99/i)).toBeInTheDocument();
  });
  
  it('renders product category', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/electronics/i)).toBeInTheDocument();
  });
});