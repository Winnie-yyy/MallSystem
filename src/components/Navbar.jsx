import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (

    <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <div className="flex flex-col">
          <Link
            to="/"
            className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition"
          >
            OUC Campus Market
          </Link>

          <span className="text-xs text-gray-400">
            中国海洋大学校内便捷商城
          </span>
        </div>


        {/* Menu */}
        <div className="hidden md:flex items-center gap-4 text-gray-700 font-medium">

          <Link
            to="/products"
            className="px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
          >
            商品
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
          >
            🛒 购物车

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
                {cartCount}
              </span>
            )}

          </Link>

          <Link
            to="/orders"
            className="px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
          >
            订单
          </Link>

          <Link
            to="/address"
            className="px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition"
          >
            地址
          </Link>

        </div>


        {/* 用户按钮 */}
        <div className="flex items-center gap-3">

          {token ? (

            <>
              <Link
                to="/profile"
                className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                个人中心
              </Link>

              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white shadow hover:bg-red-600 hover:shadow-lg transition"
              >
                退出
              </button>
            </>

          ) : (

            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                登录
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md hover:shadow-lg hover:scale-105 transition"
              >
                注册
              </Link>
            </>

          )}

        </div>

      </div>

    </nav>

  );
}

export default Navbar;