import React from 'react';
import './ProductCard.css';

interface ProductCardProps {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    color: string;
}

import { useCart } from '../context/CartContext';

import { motion } from 'framer-motion';

const ProductCard: React.FC<ProductCardProps> = ({ id, name, description, price, image, color }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({ id, name, price, image, color });
    };

    return (
        <motion.div
            className="product-card"
            style={{ '--card-color': color } as React.CSSProperties}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -10 }}
        >
            <div className="product-blob"></div>
            <div className="product-image-container">
                <img src={image} alt={name} className="product-image" />
            </div>
            <div className="product-content" style={{ width: '100%', zIndex: 2 }}>
                <h3 className="product-title">{name}</h3>
                <p className="product-desc">{description}</p>
                <div className="product-footer">
                    <span className="product-price">${price.toFixed(2)}</span>
                    <button className="btn-add" onClick={handleAddToCart}>Add to Cart</button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
