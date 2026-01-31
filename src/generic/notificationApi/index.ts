import { toast } from "react-hot-toast";

type NotificationType = "login" | "409" | "second_password";

export const notificationApi = () => {
  const notify = (type: NotificationType) => {
    switch (type) {
      case "login":
        return toast.success("Xush kelibsiz !");
      case "409":
        return toast.error("Email yoki parol xato !");
      case "second_password":
        return toast.error("Parollar mos emas !");
    }
  };
  return notify;
};
