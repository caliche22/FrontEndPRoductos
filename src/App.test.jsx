import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

describe('App Component Functional Tests', () => {
    it('renders loading state initially and then displays products', async () => {
        render(<App />);

        expect(screen.getByText(/Cargando productos.../i)).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.queryByText(/Cargando productos.../i)).not.toBeInTheDocument();
        }, { timeout: 2000 });

        expect(screen.getByText(/Cuenta de Ahorro Digital/i)).toBeInTheDocument();
        expect(screen.getByText(/Crédito Personal/i)).toBeInTheDocument();
    });

    it('filters products by search term', async () => {
        render(<App />);

        await screen.findByText(/Cuenta de Ahorro Digital/i, {}, { timeout: 3000 });

        const searchInput = screen.getByLabelText(/Buscar por nombre/i);

        fireEvent.change(searchInput, { target: { value: 'Tarjeta' } });

        expect(screen.getByText(/Tarjeta de Crédito Clásica/i)).toBeInTheDocument();
        expect(screen.queryByText(/Crédito Personal/i)).not.toBeInTheDocument();
    });

    it('adds a product to the cart and updates total', async () => {
        render(<App />);

        await screen.findByText(/Cuenta de Ahorro Digital/i, {}, { timeout: 3000 });

        const addButtons = screen.getAllByRole('button', { name: /Agregar .* al carrito/i });
        fireEvent.click(addButtons[0]);

        const cartCount = screen.getByText('1');
        expect(cartCount).toBeInTheDocument();

        const cartToggle = screen.getByLabelText(/Ver carrito/i);
        fireEvent.click(cartToggle);

        const cartModal = screen.getByRole('dialog');
        expect(cartModal).toBeInTheDocument();
        const cartItem = screen.getAllByText(/Cuenta de Ahorro Digital/i).find(el => cartModal.contains(el));
        expect(cartItem).toBeInTheDocument();
    });
});
