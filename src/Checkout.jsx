import { useEffect, useState } from "react";
import api from "./api";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [items, setItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 获取购物车选中的商品
  const fetchCart = () => {
    api.get("list/")  
      .then(res => {
        const selectedItems = res.data.filter(item => item.selected);
        setItems(selectedItems);
        setLoading(false);
      })
      .catch(err => {
        console.error("获取购物车失败", err);
        setLoading(false);
      });
  };

  // 获取用户地址
  const fetchAddress = () => {
    api.get("addresses/")  
      .then(res => {
        setAddresses(res.data);
        const defaultAddr = res.data.find(a => a.is_default);
        if (defaultAddr) setAddressId(defaultAddr.id);
      })
      .catch(err => {
        console.error("获取地址失败", err);
      });
  };

  useEffect(() => {
    fetchCart();
    fetchAddress();
  }, []);

  // 计算总价
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // 提交订单
  const createOrder = () => {
    if (!addressId) {
      alert("请选择收货地址");
      return;
    }

    api.post("create/", { address_id: addressId })  
      .then(() => {
        alert("订单创建成功");
        navigate("/orders"); // 跳转到订单页面
      })
      .catch(err => {
        console.error(err);
        alert(err.response?.data?.error || "下单失败");
      });
  };

  if (loading) return <p style={{ padding: "40px" }}>加载中...</p>;

  return (
    <div style={styles.page}>
      <h1>🧾 订单结算</h1>

      {/* 商品列表 */}
      <div style={styles.section}>
        <h2>商品信息</h2>
        {items.length === 0 && <p>没有选中的商品</p>}
        {items.map(item => (
          <div key={item.id} style={styles.productCard}>
            {item.product.image && <img src={item.product.image} alt={item.product.name} style={styles.image} />}
            <div style={styles.productInfo}>
              <h3>{item.product.name}</h3>
              <p>单价：💲{item.product.price}</p>
              <p>数量：{item.quantity}</p>
              <p>小计：💲{(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 收货地址 */}
      <div style={styles.section}>
        <h2>收货地址</h2>
        {addresses.length === 0 && <p>暂无收货地址</p>}
        {addresses.map(addr => (
          <div key={addr.id} style={styles.addressCard}>
            <input
              type="radio"
              name="address"
              checked={addressId === addr.id}
              onChange={() => setAddressId(addr.id)}
            />
            <div style={{ marginLeft: "10px" }}>
              <strong>{addr.receiver}</strong>
              <p>{addr.phone}</p>
              <p>{addr.province} {addr.city} {addr.district}</p>
              <p>{addr.detail}</p>
              {addr.is_default && <span style={styles.defaultTag}>默认地址</span>}
            </div>
          </div>
        ))}
      </div>

      {/* 总价 & 提交按钮 */}
      <h2 style={styles.total}>总价：💲{totalPrice.toFixed(2)}</h2>
      <button style={styles.button} onClick={createOrder}>提交订单</button>
    </div>
  );
}

const styles = {
  page: { padding: "40px", maxWidth: "900px", margin: "auto" },
  section: { marginBottom: "30px" },
  productCard: {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  image: { width: "90px", height: "90px", objectFit: "cover", borderRadius: "6px" },
  productInfo: { flex: 1 },
  addressCard: {
    display: "flex",
    alignItems: "flex-start",
    background: "#fff",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  defaultTag: { color: "green", fontSize: "14px" },
  total: { marginTop: "20px" },
  button: {
    backgroundColor: "green",
    color: "white",
    padding: "12px 22px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default Checkout;