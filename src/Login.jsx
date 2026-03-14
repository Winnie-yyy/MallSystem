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

  // GitHub 登录
  const githubLogin = () => {
    window.location.href = "http://127.0.0.1:8000/auth/login/github/";
  };

  return (

    <div className="flex min-h-screen">

      {/* 左侧介绍 */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col justify-center px-16">

        <h1 className="text-4xl font-bold mb-6">
          OUC Campus Market
        </h1>

        <p className="text-lg mb-8">
          中国海洋大学校内便捷商城
        </p>

        <div className="space-y-6 text-blue-100">

          <div>
            <h3 className="text-xl font-semibold">
              📦 校园好物，一站购买
            </h3>
            <p>
              学习用品、生活用品、电子设备，
              不出校园即可轻松购买。
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              ♻ 校园二手交易
            </h3>
            <p>
              同学之间安全交易闲置物品，
              让资源得到更好的利用。
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              🚴 校内配送服务
            </h3>
            <p>
              支持宿舍配送或校内自取，
              让购物更加方便快捷。
            </p>
          </div>

        </div>

        <p className="mt-10 text-sm text-blue-200">
          Designed for OUC Students
        </p>

      </div>


      {/* 右侧登录 */}
      <div className="flex flex-1 items-center justify-center bg-gray-100">

        <div className="bg-white p-8 rounded-xl shadow-md w-96">

          <h2 className="text-2xl font-bold mb-2 text-center">
            欢迎回来
          </h2>

          <p className="text-center text-gray-500 mb-6">
            登录你的校园账号
          </p>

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
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              登录
            </button>

          </form>

          <p className="text-sm text-center mt-4">

            还没有账号？

            <Link
              to="/register"
              className="text-blue-600 ml-1 hover:underline"
            >
              立即注册
            </Link>

          </p>

          {/* 分割线 */}
          <div className="flex items-center my-5">

            <div className="flex-1 h-px bg-gray-300"></div>

            <span className="px-3 text-gray-400 text-sm">
              第三方登录
            </span>

            <div className="flex-1 h-px bg-gray-300"></div>

          </div>

          {/* GitHub 登录 */}
          <button
            onClick={githubLogin}
            className="w-full border py-2 rounded-lg hover:bg-gray-100 transition"
          >
            使用 GitHub 登录
          </button>

        </div>

      </div>

    </div>

  );

}

export default Login;