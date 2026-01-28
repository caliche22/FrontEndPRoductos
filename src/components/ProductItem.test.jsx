import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductItem from './ProductItem';
import { CartContext } from '../context/CartContext';

describe('ProductItem Component Unit Tests', () => {
    const mockProduct = {
        id: 1,
        title: 'Digital Account',
        price: 0,
        category: 'Cuenta',
        image: 'test-image.jpg'
    };

    const mockAddToCart = vi.fn();

    const renderWithContext = (component) => {
        return render(
            <CartContext.Provider value={{ addToCart: mockAddToCart }}>
                {component}
            </CartContext.Provider>
        );
    };

    it('renders product details correctly', () => {
        const { getByText } = renderWithContext(<ProductItem product={mockProduct} />);
        expect(getByText('Digital Account')).toBeInTheDocument();
        expect(getByText('Gratis')).toBeInTheDocument();
        expect(getByText('Cuenta')).toBeInTheDocument();
    });

    it('renders formatted price for non-zero prices', () => {
        const productWithPrice = { ...mockProduct, price: 10000 };
        const { getByText } = renderWithContext(<ProductItem product={productWithPrice} />);
        expect(getByText('$10.000')).toBeInTheDocument();
    });

    it('calls addToCart when button is clicked', () => {
        const { getByRole } = renderWithContext(<ProductItem product={mockProduct} />);
        const button = getByRole('button', { name: /Agregar Digital Account al carrito/i });

        fireEvent.click(button);
        expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
    });
});
