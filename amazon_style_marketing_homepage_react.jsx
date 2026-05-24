export default function AmazonStyleMarketingHomepage() {
  const products = [
    {
      title: 'Wireless Headphones',
      price: '$59.99',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Gaming Laptop',
      price: '$899.99',
      image: 'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Smart Watch',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Professional Camera',
      price: '$499.99',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const categories = [
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Gaming',
    'Beauty',
    'Sports',
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Navbar */}
      <header className="bg-[#131921] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl font-extrabold text-yellow-400">ShopZone</div>
            <div className="hidden md:flex items-center bg-white rounded-xl overflow-hidden w-[500px]">
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 px-4 py-2 text-black outline-none"
              />
              <button className="bg-yellow-400 px-5 py-2 text-black font-semibold hover:bg-yellow-300 transition">
                Search
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="cursor-pointer hover:text-yellow-300 transition">
              <p className="text-xs">Hello, Sign in</p>
              <p className="font-bold">Account</p>
            </div>
            <div className="cursor-pointer hover:text-yellow-300 transition">
              <p className="text-xs">Returns</p>
              <p className="font-bold">& Orders</p>
            </div>
            <div className="cursor-pointer hover:text-yellow-300 transition">
              <p className="font-bold text-lg">🛒 Cart</p>
            </div>
          </div>
        </div>

        <div className="bg-[#232f3e] px-4 py-2 overflow-x-auto">
          <div className="max-w-7xl mx-auto flex gap-6 text-sm whitespace-nowrap">
            {categories.map((category) => (
              <button
                key={category}
                className="hover:text-yellow-300 transition"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1522199710521-72d69614c702?q=80&w=1600&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight max-w-2xl">
            Discover Amazing Deals Every Day
          </h1>
          <p className="mt-5 text-lg max-w-xl text-gray-200">
            Shop thousands of products with fast delivery, secure payments,
            and unbeatable offers.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-yellow-400 text-black px-7 py-3 rounded-2xl font-bold hover:bg-yellow-300 transition shadow-lg">
              Shop Now
            </button>
            <button className="bg-white/20 backdrop-blur px-7 py-3 rounded-2xl font-semibold hover:bg-white/30 transition">
              Explore Categories
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 -mt-16 relative z-10">
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
          <p className="text-gray-600">
            Get your products delivered quickly and safely to your doorstep.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="text-4xl mb-4">💳</div>
          <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
          <p className="text-gray-600">
            Multiple payment methods with complete transaction protection.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="text-xl font-bold mb-2">Top Rated Products</h3>
          <p className="text-gray-600">
            Explore trending products loved by thousands of customers.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold">Featured Products</h2>
          <button className="text-blue-600 font-semibold hover:underline">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2">{product.title}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-extrabold text-gray-900">
                    {product.price}
                  </p>
                  <button className="bg-yellow-400 px-4 py-2 rounded-xl font-semibold hover:bg-yellow-300 transition">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#232f3e] text-white py-16 mt-10">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-extrabold mb-4">
            Subscribe For Exclusive Offers
          </h2>
          <p className="text-gray-300 mb-8">
            Stay updated with the latest deals, discounts, and new arrivals.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-4 rounded-2xl w-full md:w-[450px] text-black outline-none"
            />
            <button className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:bg-yellow-300 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#131921] text-gray-300 py-10 mt-0">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">ShopZone</h3>
            <p>
              Your trusted online shopping destination for quality products.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <ul className="space-y-2">
              <li>Help Center</li>
              <li>Shipping</li>
              <li>Returns</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-4 text-2xl">
              <span>📘</span>
              <span>📷</span>
              <span>🐦</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 ShopZone. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
