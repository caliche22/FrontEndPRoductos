import { useState, useMemo } from 'react';
import ProductList from '../components/ProductList';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import Cart from '../components/Cart';
import productsData from '../mockData/productsMock.json';
import './Home.css';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [isCartOpen, setIsCartOpen] = useState(false);

    const categories = useMemo(() => {
        const cats = productsData.map(p => p.category);
        return [...new Set(cats)];
    }, []);

    return (
        <div className="app-container">
            <Header onCartClick={() => setIsCartOpen(true)} />

            <main className="content">
                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    categoryFilter={categoryFilter}
                    setCategoryFilter={setCategoryFilter}
                    categories={categories}
                />

                <ProductList
                    searchTerm={searchTerm}
                    categoryFilter={categoryFilter}
                />
            </main>

            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </div>
    );
};

export default Home;
