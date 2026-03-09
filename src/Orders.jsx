import { useEffect, useState } from "react";
import api from "./api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = () => {
    setLoading(true);
    setError(null);
    api.get("orderslist/")  
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("获取订单失败");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 支付订单
  const payOrder = (orderId) => {
    api.post(`pay/${orderId}/`)
      .then(() => {
        alert("支付成功");
        fetchOrders();
      })
      .catch(err => {
        console.error(err);
        alert("支付失败");
      });
  };

  // 取消订单
  const cancelOrder = (orderId) => {
    api.put(`${orderId}/status/`, { status: "cancelled" })
      .then(() => fetchOrders())
      .catch(err => console.error(err));
  };

  // 删除订单
  const deleteOrder = (orderId) => {
    if (!window.confirm("确定删除该订单吗？")) return;
    api.delete(`delete/${orderId}/`)
      .then(() => fetchOrders())
      .catch(err => console.error(err));
  };

  if (loading) return <p style={{ padding: "40px" }}>加载中...</p>;

  return (
    <div style={styles.page}>
      <h1>📦 我的订单</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!error && orders.length === 0 && <p>暂无订单</p>}

      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <h3>订单号 #{order.id}</h3>
          <p>状态：{order.status}</p>
          <p>总价：💲{order.total_price}</p>
          <p>创建时间：{new Date(order.created_at).toLocaleString()}</p>
          {order.paid_at && <p>支付时间：{new Date(order.paid_at).toLocaleString()}</p>}

          {/* 收货地址 */}
          {order.address && (
            <div style={styles.address}>
              <strong>收货人：{order.address.receiver}</strong>
              <p>电话：{order.address.phone}</p>
              <p>{order.address.province} {order.address.city} {order.address.district}</p>
              <p>{order.address.detail}</p>
            </div>
          )}

          {/* 商品列表 */}
          <div style={styles.items}>
            {order.items.map(item => (
              <div key={item.id} style={styles.item}>
                {item.product.image && <img src={item.product.image} alt={item.product.name} style={styles.image} />}
                <div>
                  <h4>{item.product.name}</h4>
                  <p>单价：💲{item.price}</p>
                  <p>数量：{item.quantity}</p>
                  <p>小计：💲{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 操作按钮 */}
          <div style={styles.btnGroup}>
            {order.status === "pending" && (
              <>
                <button style={styles.payBtn} onClick={() => payOrder(order.id)}>支付</button>
                <button style={styles.cancelBtn} onClick={() => cancelOrder(order.id)}>取消</button>
              </>
            )}
            <button style={styles.deleteBtn} onClick={() => deleteOrder(order.id)}>删除</button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: { padding: "40px", maxWidth: "1000px", margin: "auto" },
  card: { background: "#fff", padding: "20px", marginBottom: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" },
  address: { marginTop: "10px", padding: "10px", background: "#f9f9f9", borderRadius: "6px" },
  items: { marginTop: "15px" },
  item: { display: "flex", gap: "15px", marginBottom: "10px", background: "#f5f5f5", padding: "10px", borderRadius: "6px" },
  image: { width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" },
  btnGroup: { marginTop: "10px", display: "flex", gap: "10px" },
  payBtn: { padding: "8px 16px", background: "green", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" },
  cancelBtn: { padding: "8px 16px", background: "orange", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" },
  deleteBtn: { padding: "8px 16px", background: "red", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" },
};

export default Orders;