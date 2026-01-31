import { useQuery } from "@tanstack/react-query";
import { useAxios } from "../useAxios"; // yo‘lni to‘g‘riladim

interface QueryHandlerType {
  url: string;
  pathname: string;
  param?: object;
}

export const useQueryHandler = ({ url, pathname, param }: QueryHandlerType) => {
  const { request } = useAxios(); // useAxios ichidan request funksiyasini chaqiramiz

  return useQuery({
    queryKey: [pathname, param], // param ham queryKey ichiga qo‘shildi
    queryFn: () => request({ url, param }), // axios emas, request chaqiriladi
  });
};
