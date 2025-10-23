import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { toast } from "sonner";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<typeof client.api.workspaces["$post"]>;
type RequestType = InferRequestType<typeof client.api.workspaces["$post"]>;

export const useCreateWorkspace = () => {
    const queryClient = useQueryClient();
    const mutation = useMutation<ResponseType, Error, RequestType>({
        mutationFn: async ({ form }) => {
            const response = await client.api.workspaces["$post"]({ form });
            if(!response.ok) {
                throw new Error("工作区创建失败");
            }
            return await response.json();
        },
        onSuccess: () => {
            toast.success("工作区创建成功");
            queryClient.invalidateQueries({ queryKey: ["workspaces"] }); // 清除当前用户缓存
        },
        onError: () => {
            toast.error("工作区创建失败，请稍后重试");
        }
    });
    return mutation;
};