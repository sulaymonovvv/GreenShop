import { Form, Input, Button } from "antd";
import GoogleIcon from "../../../../../assets/icons/google";
import FacebookIcon from "../../../../../assets/icons/facebook";

const Register = () => {
  const input_style: string = "h-[40px] mt-2";
  const icon_style: string =
    "border h-[40px] rounded-md flex items-center justify-center gap-3 mb-4 cursor-pointer";

  const onFinish = (values: any) => {
    console.log("Form values:", values);
    // bu yerda API chaqirishingiz mumkin
  };

  return (
    <div className="w-4/5 m-auto">
      <div className="mt-5">
        <p>Enter your email and password to register.</p>
        <Form onFinish={onFinish}>
          <Form.Item
            name={"name"}
            rules={[{ required: true, message: "Plase input your name" }]}
          >
            <Input placeholder="Name" className={`${input_style}`} />
          </Form.Item>

          <Form.Item
            name={"surname"}
            rules={[{ required: true, message: "Plase input your surname" }]}
          >
            <Input placeholder="Surname" className={`${input_style}`} />
          </Form.Item>

          <Form.Item
            name={"email"}
            rules={[{ required: true, message: "Plase input your email" }]}
          >
            <Input
              type="email"
              placeholder="Enter your email address"
              className={`${input_style}`}
            />
          </Form.Item>

          <Form.Item
            name={"password"}
            rules={[{ required: true, message: "Plase input your password" }]}
          >
            <Input.Password
              placeholder="Password"
              className={`${input_style}`}
            />
          </Form.Item>

          <Form.Item
            name={"secondPassword"}
            dependencies={["password"]}
            rules={[
              { required: true, message: "Plase confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password
              placeholder="Confirm Password"
              className={`${input_style}`}
            />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-[40px] mt-2"
            >
              Register
            </Button>
          </Form.Item>

          <div className={icon_style}>
            <GoogleIcon />
            <span>Register with Google</span>
          </div>

          <div className={icon_style}>
            <FacebookIcon />
            <span>Register with Facebook</span>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Register;
