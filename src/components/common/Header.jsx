// src/components/common/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          MiniShop
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 mx-8">
          <input 
            type="text" 
            placeholder="Tìm kiếm sản phẩm..." 
            className="w-full border rounded-l px-4 py-2 focus:outline-none focus:border-blue-500"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700">
            Tìm
          </button>
        </div>

        {/* Cart Icon */}
        <div className="relative cursor-pointer">
          <span className="text-xl">🛒 Giỏ hàng</span>
          {/* Badge số lượng tạm thời cứng là 0 */}
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            0
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;