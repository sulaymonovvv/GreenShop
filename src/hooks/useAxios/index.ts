import axios from "axios";

interface AxiosType {
  url: string;
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: object;
  param?: object;
}

const access_token = "64eecf3b54abde61153d1fd3";

export const useAxios = () => {
  const request = async ({ url, method = "GET", body, param }: AxiosType) => {
    try {
      const response = await axios({
        url: `${import.meta.env.VITE_BASE_URL}/${url}`,
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${access_token}`,
        },
        data: body,
        params: {
          access_token,
          ...param,
        },
      });

      return response.data.data;
    } catch (error) {
      console.error("Axios xatosi:", error);
      throw error;
    }
  };

  return { request };
};
