import { useMutation } from "@tanstack/react-query";
import { register } from "@/services/apis/auth";

export const useRegister = () => {
  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      alert("Register success");
    },
    onError: () => {
      alert("Register failed");
    },
  });
};
