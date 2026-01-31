import { Modal } from "antd";
import { useReduxDispatch, useReduxSelector } from "../../../../hooks/useRedux";
import { setAuthorizationModalVisibility } from "../../../../redux/modal-store";
import { useState } from "react";
import Login from "./login";
import Register from "./register";

const AuthorizationModal = () => {
  const { authorizationModalVisibility } = useReduxSelector(
    (state) => state.modalSlice, // slice nomi store'da qanday qo‘shilgan bo‘lsa, shuni yozish kerak
  );
  const dispatch = useReduxDispatch();
  const [state, setState] = useState<string>("login");
  return (
    <Modal
      open={authorizationModalVisibility}
      footer={false}
      onCancel={() => dispatch(setAuthorizationModalVisibility())}
    >
      <div className="mt-10">
        <div className="flex items-center justify-center gap-4">
          <div
            onClick={() => setState("login")}
            className={`text-xl cursor-pointer ${
              state === "login" && "text-green-600"
            }`}
          >
            Login
          </div>
          <div className="bg-[#3D3D3D] w-[1px] h-5" />
          <div
            onClick={() => setState("register")}
            className={`text-xl cursor-pointer ${
              state === "register" && "text-green-600"
            }`}
          >
            Register
          </div>
        </div>

        <div>{state === "login" ? <Login /> : <Register />}</div>
      </div>
    </Modal>
  );
};

export default AuthorizationModal;
