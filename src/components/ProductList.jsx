import { useState, useEffect, useMemo } from 'react';
import ProductItem from './ProductItem';
import productsData from '../mockData/productsMock.json';
import './ProductList.css';

const ProductList = ({ searchTerm, categoryFilter }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProducts(productsData);
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
    }, [products, searchTerm, categoryFilter]);

    if (loading) {
        return (
            <div className="loading-container" aria-live="polite">
                <p>Cargando productos...</p>
            </div>
        );
    }

    if (filteredProducts.length === 0) {
        return (
            <div className="no-results" aria-live="polite">
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
            </div>
        );
    }

    return (
        <section
            className="product-list"
            role="list"
            aria-label="Listado de productos"
        >
            {filteredProducts.map(product => (
                <ProductItem key={product.id} product={product} />
            ))}
        </section>
    );
};

export default ProductList;
