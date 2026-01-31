import { useMutation } from "@tanstack/react-query";
import { useAxios } from "../../useAxios";
import { notificationApi } from "../../../generic/notificationApi";
import Cookies from "js-cookie";
import { useReduxDispatch } from "../../useRedux";
import { setAuthorizationModalVisibility } from "../../../redux/modal-store";
import { getUser } from "../../../redux/user-slice";

export const useLoginMutation = () => {
  const notify = notificationApi();
  const { request } = useAxios();
  const dispatch = useReduxDispatch();

  return useMutation({
    mutationKey: ["login"],
    mutationFn: (data: { email: string; password: string }) =>
      request({
        url: "user/sign-in",
        method: "POST",
        body: data, // agar useAxios ichida data: body bo‘lsa ishlaydi
      }),
    onSuccess(data) {
      notify("login");
      const { token, user } = data || {};
      console.log(token, user);

      if (token) Cookies.set("token", token);
      if (user) Cookies.set("user", JSON.stringify(user));
      dispatch(getUser(user));
      dispatch(setAuthorizationModalVisibility());
    },
    onError(error: { status: number }) {
      if (error.status === 409) {
        notify("409");
      }
    },
  });
};
