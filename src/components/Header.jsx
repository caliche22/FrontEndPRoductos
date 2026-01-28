import { useCart } from '../context/CartContext';
import './Header.css';

const Header = ({ onCartClick }) => {
    const { totalItems } = useCart();

    return (
        <header className="main-header">
            <div className="logo-container">
                <h1>ScotiaProducts</h1>
            </div>
            <nav className="header-nav">
                <button
                    onClick={onCartClick}
                    className="cart-toggle-btn"
                    aria-label={`Ver carrito, ${totalItems} productos`}
                >
                    <span className="cart-icon" aria-hidden="true">🛒</span>
                    <span className="cart-count" aria-live="polite">
                        {totalItems}
                    </span>
                </button>
            </nav>
        </header>
    );
};

export default Header;
