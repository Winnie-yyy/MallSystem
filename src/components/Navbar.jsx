import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          MyShop
        </Link>

        {/* Menu */}
        <div className="flex gap-8 text-gray-700">

          <Link to="/products" className="hover:text-blue-500">
            商品
          </Link>

          <Link to="/cart" className="hover:text-blue-500">
            购物车
          </Link>

          <Link to="/orders" className="hover:text-blue-500">
            订单
          </Link>

          <Link to="/address" className="hover:text-blue-500">
            地址
          </Link>

        </div>

        {/* User */}
        <div className="flex gap-4">

          {token ? (
            <>
              <Link
                to="/profile"
                className="hover:text-blue-500"
              >
                个人中心
              </Link>

              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                退出
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-blue-500"
              >
                登录
              </Link>

              <Link
                to="/register"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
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