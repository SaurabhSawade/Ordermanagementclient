import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider } from '../context/CartContext';
import MenuItemCard from '../components/MenuItemCard';

const mockItem = {
  _id: '1',
  name: 'Test Pizza',
  description: 'Delicious test pizza',
  price: 12.99,
  image: 'test.jpg',
  category: 'pizza'
};

describe('MenuItemCard', () => {
  it('renders menu item correctly', () => {
    render(
      <CartProvider>
        <MenuItemCard item={mockItem} />
      </CartProvider>
    );

    expect(screen.getByText('Test Pizza')).toBeInTheDocument();
    expect(screen.getByText('$12.99')).toBeInTheDocument();
    expect(screen.getByText('Delicious test pizza')).toBeInTheDocument();
    expect(screen.getByText('pizza')).toBeInTheDocument();
  });

  it('has add to cart button', () => {
    render(
      <CartProvider>
        <MenuItemCard item={mockItem} />
      </CartProvider>
    );

    expect(screen.getByText('Add to Cart')).toBeInTheDocument();
  });
});