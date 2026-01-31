import React from "react";
import { Form, Input } from "antd";
import GoogleIcon from "../../../../../assets/icons/google";
import FacebookIcon from "../../../../../assets/icons/facebook";
import { useLoginMutation } from "../../../../../hooks/useQuery/useQueryAction";
import { Loader } from "lucide-react";

// import Loader from "..."; // Loader komponentini import qilish kerak

const input_style = "w-full h-[40px] rounded-md border px-3";
const icon_style =
  "flex items-center gap-2 justify-center border rounded-md py-2 cursor-pointer hover:shadow-md";

const Login = () => {
  const { mutate, isPending } = useLoginMutation();

  const login = (values: { email: string; password: string }) => {
    mutate(values);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-md shadow-md">
      <Form layout="vertical" onFinish={login}>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please input your email" },
            { type: "email", message: "Email format is incorrect" },
          ]}
        >
          <Input placeholder="you@example.com" className={input_style} />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password" }]}
        >
          <Input.Password placeholder="************" className={input_style} />
        </Form.Item>

        <p className="text-end mt-2 text-[#46A358] text-sm cursor-pointer hover:underline">
          Forgot Password?
        </p>

        <button
          type="submit"
          className="bg-[#46A358] w-full mt-4 text-white h-[40px] rounded-md hover:bg-[#3d8f4b] flex items-center justify-center"
        >
          {isPending ? <Loader className="animate-spin" size={18} /> : "Login"}
        </button>
      </Form>

      {/* Divider */}
      <div className="flex items-center justify-center mt-6 mb-4 gap-4">
        <div className="w-[30%] h-[2px] bg-[#EAEAEA]" />
        <p className="w-[40%] text-[#3D3D3D] text-[13px] text-center">
          Or login with
        </p>
        <div className="w-[30%] h-[2px] bg-[#EAEAEA]" />
      </div>

      {/* Social Login */}
      <div className="flex flex-col gap-3">
        <div className={icon_style}>
          <GoogleIcon />
          <p className="text-sm text-[#3D3D3D]">Login with Google</p>
        </div>
        <div className={icon_style}>
          <FacebookIcon />
          <p className="text-sm text-[#3D3D3D]">Login with Facebook</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
