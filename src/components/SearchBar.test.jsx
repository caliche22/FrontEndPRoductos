import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from './SearchBar';

describe('SearchBar Component Unit Tests', () => {
    const defaultProps = {
        searchTerm: '',
        setSearchTerm: vi.fn(),
        categoryFilter: 'All',
        setCategoryFilter: vi.fn(),
        categories: ['Cuenta', 'Crédito', 'Tarjeta']
    };

    it('renders correct labels and placeholder', () => {
        const { getByLabelText, getByPlaceholderText } = render(<SearchBar {...defaultProps} />);
        expect(getByLabelText(/Buscar productos/i)).toBeInTheDocument();
        expect(getByPlaceholderText(/Ej. Tarjeta de crédito/i)).toBeInTheDocument();
    });

    it('calls setSearchTerm on input change', () => {
        const { getByLabelText } = render(<SearchBar {...defaultProps} />);
        const input = getByLabelText(/Buscar por nombre/i);

        fireEvent.change(input, { target: { value: 'test' } });
        expect(defaultProps.setSearchTerm).toHaveBeenCalledWith('test');
    });

    it('calls setCategoryFilter on select change', () => {
        const { getByLabelText } = render(<SearchBar {...defaultProps} />);
        const select = getByLabelText(/Filtrar por categoría/i);

        fireEvent.change(select, { target: { value: 'Cuenta' } });
        expect(defaultProps.setCategoryFilter).toHaveBeenCalledWith('Cuenta');
    });

    it('renders all category options', () => {
        const { getByText } = render(<SearchBar {...defaultProps} />);
        expect(getByText('Todas')).toBeInTheDocument();
        expect(getByText('Cuenta')).toBeInTheDocument();
        expect(getByText('Crédito')).toBeInTheDocument();
        expect(getByText('Tarjeta')).toBeInTheDocument();
    });
});
