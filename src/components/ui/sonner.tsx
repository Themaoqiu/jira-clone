"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ toastOptions, richColors = true, ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme()

  // resolvedTheme 可能是 'light' | 'dark' | 'system', 为空时默认返回 'light'; as是类型转换为 ToasterProps 中的 theme 类型
  const theme = (resolvedTheme ?? "light") as ToasterProps["theme"]

  return (
    <Sonner
      richColors={richColors}
      theme={theme}
      className="toaster group"
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
