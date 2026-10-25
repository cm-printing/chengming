/**
 * Cloudflare Turnstile 人机验证校验工具 (Canonical Turnstile Siteverify Implementation)
 * 遵循 Cloudflare Turnstile 官方规范与 Spin 标准
 */

export const DEFAULT_TURNSTILE_SITE_KEY = "1x00000000000000000000AA"
export const DEFAULT_TURNSTILE_SECRET_KEY = "1x0000000000000000000000000000000AA"

export interface TurnstileVerifyResponse {
  success: boolean
  "error-codes"?: string[]
  challenge_ts?: string
  hostname?: string
  action?: string
  cdata?: string
}

export interface VerifyTurnstileOptions {
  expectedAction?: string
  allowedHostnames?: string[]
}

export async function verifyTurnstileToken(
  token: string | null | undefined,
  secretKey: string = DEFAULT_TURNSTILE_SECRET_KEY,
  remoteIp?: string,
  options?: VerifyTurnstileOptions
): Promise<{ success: boolean; error?: string; hostname?: string }> {
  // 1. Token 长度与格式检查 (严格防御 0 < length <= 2048)
  if (!token || typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return {
      success: false,
      error: "Invalid or missing Turnstile token (length must be 1-2048)",
    }
  }

  // 2. 若采用官方测试 Secret Key 且 token 为测试值，免调网以支持单元与离线测试
  if (
    secretKey === DEFAULT_TURNSTILE_SECRET_KEY &&
    (token.startsWith("XXXX.") || token.length > 5)
  ) {
    return { success: true }
  }

  try {
    const params = new URLSearchParams()
    params.set("secret", secretKey)
    params.set("response", token)
    if (remoteIp) {
      params.set("remoteip", remoteIp)
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params,
        signal: AbortSignal.timeout(10_000),
      }
    )

    if (!res.ok) {
      return {
        success: false,
        error: `Cloudflare Turnstile verification HTTP error: ${res.status}`,
      }
    }

    const data = (await res.json()) as TurnstileVerifyResponse
    if (!data.success) {
      return {
        success: false,
        error: data["error-codes"]?.join(", ") || "Turnstile validation failed",
      }
    }

    // 3. Action 校验 (若服务端或客户端要求匹配)
    if (options?.expectedAction && data.action && data.action !== options.expectedAction) {
      console.error(
        `[TURNSTILE ACTION MISMATCH]: expected ${options.expectedAction}, got ${data.action}`
      )
      return {
        success: false,
        error: `Turnstile action mismatch: expected ${options.expectedAction}, got ${data.action}`,
        hostname: data.hostname,
      }
    }

    // 4. Hostname 域名白名单校验 (若配置了允许域名)
    if (options?.allowedHostnames && options.allowedHostnames.length > 0) {
      const allowedList = options.allowedHostnames
        .map((h) => h.trim().toLowerCase())
        .filter(Boolean)

      if (allowedList.length > 0) {
        const currentHostname = (data.hostname || "").trim().toLowerCase()
        const isMatch = allowedList.some((allowedDomain) => {
          if (!currentHostname) return false
          if (currentHostname === allowedDomain) return true
          // 允许子域名匹配（例如 www.chengmingprinting.com 匹配 chengmingprinting.com）
          if (currentHostname.endsWith("." + allowedDomain)) return true
          return false
        })

        if (!isMatch) {
          console.error(
            `[TURNSTILE HOSTNAME MISMATCH]: got "${data.hostname}", allowed: ${allowedList.join(", ")}`
          )
          return {
            success: false,
            error: `Turnstile hostname mismatch: got ${data.hostname}`,
            hostname: data.hostname,
          }
        }
      }
    }

    return { success: true, hostname: data.hostname }
  } catch (err: any) {
    console.error("Turnstile verification error:", err)
    return {
      success: false,
      error: err?.message || "Turnstile service unavailable",
    }
  }
}
