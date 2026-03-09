import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "./api";

function ProductDetail() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  // 获取商品详情
  const fetchProduct = () => {

    api.get(`products/${id}/`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.error("获取商品失败:", err);
      });

  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // 提交评价
  const submitReview = async () => {

    try {

      await api.post("reviews/create/", {
        product: id,
        rating: rating,
        comment: review
      });

      alert("评价成功！");
      setReview("");
      setRating(5);

      fetchProduct();

    } catch (err) {

      console.error(err);
      alert("评价失败");

    }
  };

  // 加入购物车
  const addToCart = () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("已加入购物车 🛒");
  };

  if (!product) {
    return <p style={{ padding: "40px" }}>Loading...</p>;
  }

  return (

    <div style={styles.page}>

      <button onClick={() => navigate(-1)}>
        ← 返回
      </button>

      <div style={styles.card}>

        <h2>{product.name}</h2>

        <p style={styles.price}>
          💲 {product.price}
        </p>

        <p>{product.description}</p>

        <p>库存：{product.stock}</p>

        <p>
          ⭐评分：{product.average_rating || 0}
          （{product.review_count || 0} 条评价）
        </p>

        {/* 商品图片 */}
        <div>
          {product.images && product.images.map((img) => (
            <img
              key={img.id}
              src={img.image_url}
              alt=""
              style={styles.image}
            />
          ))}
        </div>

        {/* 加入购物车 */}
        <button
          onClick={addToCart}
          style={styles.cartButton}
        >
          🛒 加入购物车
        </button>

        {/* 评论列表 */}
        <div style={styles.reviewList}>

          <h3>用户评价</h3>

          {product.reviews && product.reviews.length === 0 &&
            <p>暂无评价</p>
          }

          {product.reviews && product.reviews.map((r) => (

            <div key={r.id} style={styles.reviewItem}>

              <strong>{r.user}</strong>

              <p>⭐ {r.rating}</p>

              <p>{r.comment}</p>

            </div>

          ))}

        </div>

        {/* 写评论 */}
        <div style={styles.reviewBox}>

          <h3>写评价</h3>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">5 ⭐</option>
            <option value="4">4 ⭐</option>
            <option value="3">3 ⭐</option>
            <option value="2">2 ⭐</option>
            <option value="1">1 ⭐</option>
          </select>

          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="写下你的评价..."
            style={styles.textarea}
          />

          <button
            onClick={submitReview}
            style={styles.button}
          >
            提交评价
          </button>

        </div>

        <div style={{ marginTop: "20px" }}>
          <Link to="/cart">
            <button style={styles.button}>
              查看购物车
            </button>
          </Link>
        </div>

      </div>

    </div>

  );
}

const styles = {

  page: {
    padding: "40px",
    maxWidth: "900px",
    margin: "auto",
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginTop: "20px",
  },

  price: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#007bff",
    marginTop: "10px",
  },

  image: {
    width: "200px",
    margin: "10px",
  },

  cartButton: {
    background: "#28a745",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "20px",
  },

  reviewList: {
    marginTop: "30px",
  },

  reviewItem: {
    borderBottom: "1px solid #eee",
    padding: "10px 0",
  },

  reviewBox: {
    marginTop: "30px",
  },

  textarea: {
    width: "100%",
    height: "80px",
    padding: "10px",
    marginTop: "10px",
  },

  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },

};

export default ProductDetail;