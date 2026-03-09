import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const token = localStorage.getItem("access_token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      setError(true);
      setLoading(false);
      return;
    }

    api
      .get("profile/", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setUser(res.data);
        setError(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    alert("已退出登录");
    navigate("/"); // 使用 React Router 跳转
  };

  if (loading) return <p>加载中...</p>;
  if (error) return <p>获取用户信息失败，请重新登录。</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>用户中心</h2>
      <p>用户名: {user.username}</p>
      <button onClick={handleLogout}>退出登录</button>
    </div>
  );
}

export default Profile;