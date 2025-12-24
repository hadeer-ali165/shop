import React, { useState } from 'react';

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  // بيانات المنتجات مع صور إلكترونيات حقيقية من Unsplash
  const products = [
    { 
      id: 1, 
      name: 'Noise Cancelling Headphones', 
      category: 'Audio', 
      price: 299, 
      oldPrice: 350, 
      tag: 'Best Seller', 
      img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80' 
    },
    { 
      id: 2, 
      name: 'Retro Digital Camera', 
      category: 'Lifestyle', 
      price: 549, 
      tag: 'New Release', 
      img: 'https://images.unsplash.com/photo-1510127034890-c2f8559b1e35?w=800&q=80' 
    },
    { 
      id: 3, 
      name: 'Smart Minimalist Watch', 
      category: 'Wearables', 
      price: 199, 
      oldPrice: 240, 
      tag: 'Limited Edition', 
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' 
    },
    { 
        id: 4, 
        name: 'Portable Bluetooth Speaker', 
        category: 'Audio', 
        price: 89, 
        tag: 'On Sale', 
        img: 'https://images.unsplash.com/photo-1608156639585-34052e81c99f?w=800&q=80' 
      },
      { 
        id: 5, 
        name: 'Mechanical Gaming Keyboard', 
        category: 'Computing', 
        price: 129, 
        oldPrice: 159,
        tag: 'Pro Choice', 
        img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80' 
      },
      { 
        id: 6, 
        name: 'Wireless Ergonomic Mouse', 
        category: 'Computing', 
        price: 59, 
        tag: 'Trending', 
        img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80' 
      },
  ];

  const filters = ['All', 'Audio', 'Wearables', 'Computing', 'Lifestyle'];

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="bg-white px-4 md:px-12 py-10">
      
      {/* قسم الفلترة (Filter UI) */}
      <div className="flex flex-wrap items-center justify-between mb-12 border-b pb-6 border-gray-100">
        <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-0">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mr-4">Filter by</span>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold transition-all duration-300 border
                ${activeFilter === filter 
                  ? 'bg-black text-white border-black' 
                  : 'bg-gray-50 text-gray-600 border-transparent hover:border-gray-200'}`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Sort by: <span className="text-black ml-2 cursor-pointer">Best Sellers</span>
        </div>
      </div>

      {/* شبكة المنتجات (Product Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            className="relative flex flex-col items-center group cursor-pointer"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* التاج */}
            <span className="absolute top-4 right-4 z-10 bg-[#ccff00] text-black text-[9px] font-bold px-3 py-1 uppercase tracking-tighter">
              {product.tag}
            </span>

            {/* حاوية الصورة */}
            <div className="relative w-full aspect-[4/5] bg-[#f9f9f9] overflow-hidden rounded-sm transition-all duration-500">
              <img 
                src={product.img} 
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-700 
                  ${hoveredId === product.id ? 'scale-110' : 'scale-100'}`}
              />

              {/* Overlay طبقة غامقة عند الـ Hover لزيادة وضوح الأزرار */}
              <div className={`absolute inset-0 bg-black/10 transition-opacity duration-500 ${hoveredId === product.id ? 'opacity-100' : 'opacity-0'}`} />

              {/* أزرار الـ Hover */}
              <div className={`absolute inset-x-0 bottom-6 px-6 flex flex-col gap-2 z-20 transition-all duration-500 transform
                ${hoveredId === product.id ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <button className="w-full bg-[#b5c7f7] text-black py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition shadow-lg">
                  Add to Cart
                </button>
                <button className="w-full bg-white text-black py-3 text-[11px] font-bold border border-gray-100 uppercase tracking-widest hover:bg-gray-50 transition shadow-lg">
                  See Details
                </button>
              </div>
            </div>

            {/* معلومات المنتج */}
            <div className="mt-6 text-center">
              <h3 className="text-[14px] font-bold tracking-tight mb-1 text-[#1a1a1a]">{product.name}</h3>
              <p className="text-[11px] text-gray-400 mb-2 uppercase tracking-widest">Premium Edition</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-[13px] font-bold text-black">AED {product.price}</span>
                {product.oldPrice && (
                  <span className="text-[12px] text-gray-300 line-through">AED {product.oldPrice}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;