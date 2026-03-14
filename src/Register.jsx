import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    phone: ""
  });

  const [code, setCode] = useState("");
  const [countdown, setCountdown] = useState(0);

  // 发送验证码
  const sendCode = () => {

    if (!form.phone) {
      alert("请输入手机号");
      return;
    }

    axios.post("http://127.0.0.1:8000/api/send_code/", {
      phone: form.phone
    })
      .then(() => {

        alert("验证码已发送");

        let time = 60;
        setCountdown(time);

        const timer = setInterval(() => {

          time--;
          setCountdown(time);

          if (time <= 0) {
            clearInterval(timer);
          }

        }, 1000);

      })
      .catch(() => {
        alert("发送失败");
      });

  };

  // 注册
  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post("http://127.0.0.1:8000/api/register/", {
      ...form,
      code
    })
      .then(() => {
        alert("注册成功");
        navigate("/login");
      })
      .catch(() => {
        alert("注册失败");
      });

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

      </div>

      {/* 右侧注册框 */}
      <div className="flex flex-1 items-center justify-center bg-gray-100">

        <div className="bg-white p-8 rounded-xl shadow-md w-96">

          <h2 className="text-2xl font-bold mb-2 text-center">
            创建账号
          </h2>

          <p className="text-center text-gray-500 mb-6">
            加入 OUC Campus Market
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* 用户名 */}
            <input
              placeholder="用户名"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
            />

            {/* 密码 */}
            <input
              type="password"
              placeholder="密码"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {/* 手机号 */}
            <input
              placeholder="手机号"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            {/* 验证码 */}
            <div className="flex gap-2">

              <input
                placeholder="验证码"
                className="border rounded-lg px-4 py-2 flex-1"
                onChange={(e) => setCode(e.target.value)}
              />

              <button
                type="button"
                onClick={sendCode}
                disabled={countdown > 0}
                className="bg-gray-200 px-3 rounded-lg hover:bg-gray-300"
              >
                {countdown > 0 ? `${countdown}s` : "发送验证码"}
              </button>

            </div>

            {/* 注册按钮 */}
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              注册账号
            </button>

          </form>

          {/* 登录入口 */}
          <p className="text-sm text-center mt-4">

            已有账号？

            <a
              href="/login"
              className="text-blue-600 ml-1 hover:underline"
            >
              立即登录
            </a>

          </p>

          {/* 分割线 */}
          <div className="flex items-center my-4">

            <div className="flex-1 h-px bg-gray-300"></div>

            <span className="px-3 text-gray-400 text-sm">
              其他登录方式
            </span>

            <div className="flex-1 h-px bg-gray-300"></div>

          </div>

          {/* GitHub 登录 */}
          <button
            onClick={() =>
              window.location.href = "http://127.0.0.1:8000/auth/login/github/"
            }
            className="w-full border py-2 rounded-lg hover:bg-gray-100"
          >
            使用 GitHub 登录
          </button>

        </div>

      </div>

    </div>

  );
}

export default Register;