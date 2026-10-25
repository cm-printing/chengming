import { z } from "zod"

/**
 * 统一联系表单与询盘提交的 Zod 校验规则
 */
export const ContactFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "请输入您的名字 / First name is required")
    .max(50, "名字过长 / Name is too long"),
  lastName: z
    .string()
    .trim()
    .min(1, "请输入您的姓氏 / Last name is required")
    .max(50, "姓氏过长 / Last name is too long"),
  email: z
    .string()
    .trim()
    .regex(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "请输入有效的电子邮箱地址 / Please enter a valid email address"
    )
    .max(100, "邮箱过长 / Email is too long"),
  phone: z
    .string()
    .trim()
    .max(30, "电话格式过长 / Phone is too long")
    .optional()
    .nullable(),
  company: z
    .string()
    .trim()
    .max(100, "公司名称过长 / Company name is too long")
    .optional()
    .nullable(),
  message: z
    .string()
    .trim()
    .min(3, "留言内容至少需要 3 个字符 / Message must be at least 3 characters")
    .max(3000, "留言内容过长 / Message is too long"),
  acceptTerms: z.boolean().refine((val: boolean) => val === true, {
    message: "请阅读并同意服务条款 / You must agree to terms and conditions",
  }),

  // 来源与上下文信息
  source: z.string().trim().optional().default("contact_page"),
  productSku: z.string().trim().optional().nullable(),
  productTitle: z.string().trim().optional().nullable(),

  // 双重防机刷：蜜罐字段（机器人会自动填写，人类不可见）
  company_website: z.string().optional().nullable(),

  // Cloudflare Turnstile 人机验证 Token
  turnstileToken: z.string().optional().nullable(),
})

export type ContactFormData = z.infer<typeof ContactFormSchema>

/**
 * 统一服务端校验与防机刷清洗
 */
export function validateContactSubmission(data: unknown) {
  const result = ContactFormSchema.safeParse(data)
  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {}
    for (const issue of result.error.issues) {
      const path = issue.path[0]?.toString() || "_global"
      if (!fieldErrors[path]) fieldErrors[path] = []
      fieldErrors[path].push(issue.message)
    }
    return {
      success: false as const,
      errors: fieldErrors,
    }
  }

  // 蜜罐检查：如果隐藏的 company_website 有值，判断为机器人
  if (result.data.company_website && result.data.company_website.trim().length > 0) {
    return {
      success: false as const,
      isBot: true,
      errors: { company_website: ["Bot submission detected"] },
    }
  }

  return {
    success: true as const,
    data: result.data,
  }
}
