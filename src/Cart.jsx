import { useEffect, useState } from "react";
import api from "./api";
import { Link } from "react-router-dom";

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  // 获取购物车
  const fetchCart = () => {

    api.get("list/")
      .then((res) => {

        setCartItems(res.data);

        const allSelected =
          res.data.length > 0 &&
          res.data.every((item) => item.selected);

        setSelectAll(allSelected);

      })
      .catch((err) => {
        console.error("获取购物车失败:", err);
      });

  };

  useEffect(() => {
    fetchCart();
  }, []);

  // 修改数量
  const updateQuantity = (id, quantity) => {

    if (quantity < 1) return;

    api.put(`update/${id}/`, { quantity })
      .then(() => {
        fetchCart();
      });

  };

  // 增加数量
  const increaseQty = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  // 减少数量
  const decreaseQty = (item) => {
    updateQuantity(item.id, item.quantity - 1);
  };

  // 删除商品
  const deleteItem = (id) => {

    api.delete(`delete/${id}/`)
      .then(() => {
        fetchCart();
      });

  };

  // 单选商品
  const toggleSelect = (id) => {

    api.put(`select/${id}/`)
      .then(() => {
        fetchCart();
      });

  };

  // 全选
  const toggleSelectAll = () => {

    const newValue = !selectAll;

    const requests = cartItems.map((item) => {

      if (item.selected !== newValue) {
        return api.put(`select/${item.id}/`);
      }

      return null;

    });

    Promise.all(requests)
      .then(() => {
        fetchCart();
      });

  };

  // 计算总价
  const totalPrice = cartItems.reduce((sum, item) => {

    if (item.selected) {
      return sum + item.product.price * item.quantity;
    }

    return sum;

  }, 0);

  // 选中商品数量
  const selectedCount = cartItems.filter(
    (item) => item.selected
  ).length;

  return (

    <div style={styles.page}>

      <h1>🛒 我的购物车</h1>

      {cartItems.length === 0 ? (
        <p>购物车是空的，快去校园商城逛逛吧</p>
      ) : (
        <>

          {cartItems.map((item) => (

            <div key={item.id} style={styles.card}>

              {/* 选择 */}
              <input
                type="checkbox"
                checked={item.selected}
                onChange={() => toggleSelect(item.id)}
              />

              {/* 商品图片 */}
              {item.product.image && (
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  style={styles.image}
                />
              )}

              {/* 商品信息 */}
              <div style={styles.info}>

                <h3>{item.product.name}</h3>

                <p>单价：💲{item.product.price}</p>

                {/* 数量控制 */}
                <div style={styles.qtyBox}>

                  <button
                    onClick={() => decreaseQty(item)}
                    style={styles.qtyBtn}
                  >
                    -
                  </button>

                  <span style={styles.qty}>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item)}
                    style={styles.qtyBtn}
                  >
                    +
                  </button>

                </div>

              </div>

              {/* 小计 */}
              <div style={styles.subtotal}>
                💲{(item.product.price * item.quantity).toFixed(2)}
              </div>

              {/* 删除 */}
              <button
                style={styles.delete}
                onClick={() => deleteItem(item.id)}
              >
                删除
              </button>

            </div>

          ))}

          {/* 底部结算栏 */}
          <div style={styles.footer}>

            <div>

              <input
                type="checkbox"
                checked={selectAll}
                onChange={toggleSelectAll}
              />

              <span style={{marginLeft:"8px"}}>
                全选
              </span>

            </div>

            <div>

              已选 {selectedCount} 件商品　

              <strong>
                总价：💲{totalPrice.toFixed(2)}
              </strong>

            </div>

            <Link to="/checkout">
              <button style={styles.checkout}>
                去结算
              </button>
            </Link>

          </div>

        </>
      )}

    </div>

  );

}

const styles = {

  page:{
    padding:"40px",
    maxWidth:"1000px",
    margin:"auto"
  },

  card:{
    display:"flex",
    alignItems:"center",
    gap:"20px",
    background:"#fff",
    padding:"20px",
    marginBottom:"15px",
    borderRadius:"8px",
    boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
  },

  image:{
    width:"90px",
    height:"90px",
    objectFit:"cover",
    borderRadius:"6px"
  },

  info:{
    flex:1
  },

  qtyBox:{
    display:"flex",
    alignItems:"center",
    marginTop:"10px"
  },

  qtyBtn:{
    width:"30px",
    height:"30px",
    border:"1px solid #ccc",
    background:"#f5f5f5",
    cursor:"pointer"
  },

  qty:{
    padding:"0 15px"
  },

  subtotal:{
    width:"100px",
    fontWeight:"bold"
  },

  delete:{
    background:"red",
    color:"white",
    border:"none",
    padding:"8px 12px",
    borderRadius:"6px",
    cursor:"pointer"
  },

  footer:{
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    marginTop:"30px",
    padding:"20px",
    background:"#fff",
    borderRadius:"8px",
    boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
  },

  checkout:{
    background:"green",
    color:"white",
    border:"none",
    padding:"12px 24px",
    borderRadius:"6px",
    cursor:"pointer",
    fontSize:"16px"
  }

};

export default Cart;