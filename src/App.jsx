import './App.css';
import { CartProvider } from './context/CartContext';
import Home from './views/Home';

function App() {
  return (
    <CartProvider>
      <Home />
    </CartProvider>
  );
}

export default App;
