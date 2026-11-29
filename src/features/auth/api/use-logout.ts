import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferResponseType } from "hono";

import { client } from "@/lib/rpc";
import { useRouter } from "next/navigation";

type ResponseType = InferResponseType<typeof client.api.auth.logout["$post"]>;

export const useLogout = () => {
    const router = useRouter();
    const queryClient = useQueryClient();

    const mutation = useMutation<ResponseType, Error>({
        mutationFn: async () => {
            const response = await client.api.auth.logout["$post"](); // 发起登出请求
            if(!response.ok) {
                throw new Error("登出失败");
            }
            return await response.json();
        },
        onSuccess: () => {
            toast.success("登出成功");
            queryClient.invalidateQueries({ queryKey: ["current"] }); // 清除当前用户缓存
            queryClient.invalidateQueries({ queryKey: ["workspaces"] }); // 清除工作区缓存
            router.push("/sign-in"); // 跳转到登录页
        },
        onError: () => {
            toast.error("登出失败，请稍后重试");
        }
    });
    return mutation;
};