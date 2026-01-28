import { render, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CartProvider, useCart } from './CartContext';

const TestComponent = () => {
    const { cart, totalItems, totalPrice, addToCart, removeFromCart, clearCart } = useCart();
    return (
        <div>
            <div data-testid="total-items">{totalItems}</div>
            <div data-testid="total-price">{totalPrice}</div>
            <button onClick={() => addToCart({ id: 1, title: 'Product 1', price: 100 })}>Add 1</button>
            <button onClick={() => addToCart({ id: 2, title: 'Product 2', price: 200 })}>Add 2</button>
            <button onClick={() => removeFromCart(1)}>Remove 1</button>
            <button onClick={() => clearCart()}>Clear</button>
            <div data-testid="cart-length">{cart.length}</div>
        </div>
    );
};

describe('CartContext Unit Tests', () => {
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });

    it('provides initial empty state', () => {
        const { getByTestId } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );
        expect(getByTestId('total-items').textContent).toBe('0');
        expect(getByTestId('total-price').textContent).toBe('0');
    });

    it('adds items to cart and updates totals', () => {
        const { getByTestId, getByText } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => {
            getByText('Add 1').click();
        });
        expect(getByTestId('total-items').textContent).toBe('1');
        expect(getByTestId('total-price').textContent).toBe('100');

        act(() => {
            getByText('Add 2').click();
        });
        expect(getByTestId('total-items').textContent).toBe('2');
        expect(getByTestId('total-price').textContent).toBe('300');
    });

    it('increments quantity when adding same item twice', () => {
        const { getByTestId, getByText } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => {
            getByText('Add 1').click();
            getByText('Add 1').click();
        });

        expect(getByTestId('cart-length').textContent).toBe('1');
        expect(getByTestId('total-items').textContent).toBe('2');
        expect(getByTestId('total-price').textContent).toBe('200');
    });

    it('removes items from cart', () => {
        const { getByTestId, getByText } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => {
            getByText('Add 1').click();
            getByText('Remove 1').click();
        });

        expect(getByTestId('total-items').textContent).toBe('0');
    });

    it('clears the cart', () => {
        const { getByTestId, getByText } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => {
            getByText('Add 1').click();
            getByText('Add 2').click();
            getByText('Clear').click();
        });

        expect(getByTestId('total-items').textContent).toBe('0');
        expect(getByTestId('cart-length').textContent).toBe('0');
    });

    it('persists to localStorage', () => {
        const { getByText } = render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        act(() => {
            getByText('Add 1').click();
        });

        const savedCart = JSON.parse(localStorage.getItem('cart'));
        expect(savedCart).toHaveLength(1);
        expect(savedCart[0].title).toBe('Product 1');
    });
});
