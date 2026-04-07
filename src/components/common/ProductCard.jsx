// src/components/common/ProductCard.jsx
import React from 'react';
import Button from '../ui/Button';

const ProductCard = ({ title, price, imageUrl }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white">
      <img 
        src={imageUrl || "https://via.placeholder.com/150"} 
        alt={title} 
        className="w-full h-48 object-cover rounded-md mb-4" 
      />
      <h3 className="text-lg font-medium text-gray-800 truncate">{title}</h3>
      <p className="text-red-500 font-bold mt-2">{price.toLocaleString()} VNĐ</p>
      
      <div className="mt-4">
        <Button variant="primary" className="w-full">
          Thêm vào giỏ
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;