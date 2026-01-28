import React from 'react';
import { useCart } from '../context/CartContext';
import './ProductItem.css';

const ProductItem = React.memo(({ product }) => {
    const { addToCart } = useCart();

    return (
        <article
            className="product-card"
            role="listitem"
            aria-labelledby={`product-title-${product.id}`}
        >
            <img
                src={product.image}
                alt=""
                role="presentation"
                className="product-image"
            />
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 id={`product-title-${product.id}`}>{product.title}</h3>
                <p className="product-price">
                    {product.price === 0 ? 'Gratis' : `$${product.price.toLocaleString()}`}
                </p>
                <button
                    onClick={() => addToCart(product)}
                    aria-label={`Agregar ${product.title} al carrito`}
                    className="add-to-cart-btn"
                >
                    Agregar al carrito
                </button>
            </div>
        </article>
    );
});

ProductItem.displayName = 'ProductItem';

export default ProductItem;
