import { useEffect, useState } from "react";
import api from "./api";
import { Link } from "react-router-dom";

function ProductList() {

  const [products, setProducts] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [search, setSearch] = useState("");

  // 获取商品
  const fetchProducts = (url) => {
    api.get(url).then((res) => {
      setProducts(res.data.results);
      setNextPage(res.data.next);
      setPrevPage(res.data.previous);
    });
  };

  useEffect(() => {
    fetchProducts("products/");
  }, []);

  // 搜索
  const handleSearch = () => {
    fetchProducts(`products/?search=${search}`);
  };

  // 加入购物车
  const addToCart = async (productId) => {
    try {

      await api.post("add/", {
        product_id: productId,
        quantity: 1
      });

      alert("🛒 已加入购物车");

    } catch (error) {

      console.error(error);
      alert("加入购物车失败");

    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">

      {/* Banner */}
      <div className="bg-blue-600 text-white rounded-xl p-8 mb-8">
        <h1 className="text-3xl font-bold">
          便民商城系统
        </h1>

        <p className="mt-2 text-blue-100">
          发现优质商品，享受购物乐趣
        </p>
      </div>

      {/* 标题 + 搜索 */}
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          🛍 商品列表
        </h2>

        <div className="flex gap-2">

          <input
            type="text"
            placeholder="搜索商品..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            搜索
          </button>

        </div>

      </div>

      {/* 商品列表 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >

            <Link to={`/products/${product.id}`}>

              {/* 商品图片 */}
              <div className="h-40 bg-gray-200 rounded mb-3 flex items-center justify-center text-4xl">
                📦
              </div>

              <h3 className="font-semibold text-lg">
                {product.name}
              </h3>

              <p className="text-red-500 font-bold mt-2">
                $ {product.price}
              </p>

            </Link>

            {/* 加入购物车 */}
            <button
              onClick={() => addToCart(product.id)}
              className="mt-3 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
            >
              加入购物车
            </button>

          </div>

        ))}

      </div>

      {/* 分页 */}
      <div className="flex justify-center gap-4 mt-10">

        {prevPage && (
          <button
            onClick={() => fetchProducts(prevPage)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            上一页
          </button>
        )}

        {nextPage && (
          <button
            onClick={() => fetchProducts(nextPage)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            下一页
          </button>
        )}

      </div>

    </div>
  );
}

export default ProductList;