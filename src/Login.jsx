import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://127.0.0.1:8000/api/login/", form)
      .then((res) => {

        localStorage.setItem("access_token", res.data.access_token);
        localStorage.setItem("refresh_token", res.data.refresh_token);

        alert("登录成功");

        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        alert("登录失败");
      });
  };

  // GitHub登录
  const githubLogin = () => {
    window.location.href = "http://127.0.0.1:8000/auth/login/github/";
  };

  return (

    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          用户登录
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            placeholder="用户名"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="密码"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            登录
          </button>

        </form>

        <p className="text-sm text-center mt-4">
          还没有账号？
          <Link to="/register" className="text-blue-500 ml-1">
            去注册
          </Link>
        </p>

        {/* 分割线 */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-gray-400 text-sm">第三方登录</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* GitHub登录 */}
        <button
          onClick={githubLogin}
          className="w-full border py-2 rounded-lg hover:bg-gray-100 transition"
        >
          使用 GitHub 登录
        </button>

      </div>

    </div>

  );

}

export default Login;