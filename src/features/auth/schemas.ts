import { z } from "zod"

export const loginSchema = z.object({
    email: z.string().email("请输入有效的邮箱地址"),
    password: z.string().min(8, "密码至少需要8个字符"),
})

export const registerSchema = z.object({
    name: z.string().trim().min(1, "用户名不能为空"),
    email: z.string().email("请输入有效的邮箱地址"),
    password: z.string().min(8, "密码至少需要8个字符"),
})