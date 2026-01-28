import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
    const { cart, totalItems, totalPrice, removeFromCart, clearCart } = useCart();

    if (!isOpen) return null;

    return (
        <aside className="cart-modal" role="dialog" aria-modal="true" aria-label="Carrito de compras">
            <div className="cart-content">
                <header className="cart-header">
                    <h2>Tu Carrito ({totalItems})</h2>
                    <button
                        onClick={onClose}
                        aria-label="Cerrar carrito"
                        className="close-btn"
                    >
                        ×
                    </button>
                </header>

                {cart.length === 0 ? (
                    <p className="empty-cart-msg">Tu carrito está vacío.</p>
                ) : (
                    <>
                        <ul className="cart-items" role="list">
                            {cart.map(item => (
                                <li key={item.id} className="cart-item" role="listitem">
                                    <div className="item-info">
                                        <span className="item-title">{item.title}</span>
                                        <span className="item-qty">x{item.quantity}</span>
                                    </div>
                                    <div className="item-price-actions">
                                        <span>${(item.price * item.quantity).toLocaleString()}</span>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            aria-label={`Eliminar ${item.title} del carrito`}
                                            className="remove-btn"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="cart-footer">
                            <div className="cart-total">
                                <strong>Total:</strong>
                                <span>${totalPrice.toLocaleString()}</span>
                            </div>
                            <button className="checkout-btn">Finalizar Compra</button>
                            <button
                                onClick={clearCart}
                                className="clear-cart-btn"
                                aria-label="Vaciar carrito"
                            >
                                Vaciar carrito
                            </button>
                        </div>
                    </>
                )}
            </div>
        </aside>
    );
};

export default Cart;
