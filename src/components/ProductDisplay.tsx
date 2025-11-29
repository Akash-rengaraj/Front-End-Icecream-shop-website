import React from 'react';
import ProductCard from './ProductCard';
import './ProductDisplay.css';

import { products } from '../data/products';

const ProductDisplay: React.FC = () => {
    return (
        <section className="product-display" id="products">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Our <span className="highlight">Awesome</span> Flavors</h2>
                    <p className="section-subtitle">Discover the taste of perfection.</p>
                </div>

                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductDisplay;
