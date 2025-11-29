import React from 'react';
import ProductDisplay from '../components/ProductDisplay';

const Shop: React.FC = () => {
    return (
        <div className="page-shop" style={{ paddingTop: '80px' }}>
            <ProductDisplay />
        </div>
    );
};

export default Shop;
