import * as React from "react"

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string
          action?: string
          callback?: (token: string) => void
          "error-callback"?: () => void
          "expired-callback"?: () => void
          theme?: "light" | "dark" | "auto"
          size?: "normal" | "compact" | "flexible"
        }
      ) => string
      reset: (widgetId: string) => void
      remove: (widgetId: string) => void
    }
  }
}

export interface TurnstileWidgetRef {
  reset: () => void
}

export interface TurnstileWidgetProps {
  siteKey?: string
  action?: string
  onVerify: (token: string) => void
  onError?: () => void
  onExpire?: () => void
  theme?: "light" | "dark" | "auto"
  className?: string
}

export const TurnstileWidget = React.forwardRef<TurnstileWidgetRef, TurnstileWidgetProps>(
  function TurnstileWidget(
    {
      siteKey,
      action = "contact",
      onVerify,
      onError,
      onExpire,
      theme = "auto",
      className = "",
    },
    ref
  ) {
    const effectiveSiteKey =
      siteKey ||
      (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined) ||
      "0x4AAAAAAFk8hH6oMk5okre8" // 优先使用项目已创建的 Turnstile Widget Site Key

    const containerRef = React.useRef<HTMLDivElement>(null)
    const widgetIdRef = React.useRef<string | null>(null)

    // 对外暴露重置接口，支持在提交失败后重置 Token，防止 duplicate token 报错
    React.useImperativeHandle(ref, () => ({
      reset: () => {
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.reset(widgetIdRef.current)
          } catch (e) {
            console.error("Turnstile reset error:", e)
          }
        }
      },
    }))

  // 使用 ref 稳定存储外部回调函数，避免父组件 state 变化（如表单敲字输入）引起回调引用变动导致 Widget 被反复销毁与重绘
  const onVerifyRef = React.useRef(onVerify)
  const onErrorRef = React.useRef(onError)
  const onExpireRef = React.useRef(onExpire)

  React.useEffect(() => {
    onVerifyRef.current = onVerify
  }, [onVerify])

  React.useEffect(() => {
    onErrorRef.current = onError
  }, [onError])

  React.useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  React.useEffect(() => {
    let isMounted = true

    const renderWidget = () => {
      if (!isMounted || !containerRef.current || !window.turnstile) return

      // 若当前容器已经成功挂载并且有效，无需重复 render
      if (widgetIdRef.current) {
        return
      }

      try {
        const id = window.turnstile.render(containerRef.current, {
          sitekey: effectiveSiteKey,
          action,
          theme,
          callback: (token: string) => {
            if (isMounted && onVerifyRef.current) {
              onVerifyRef.current(token)
            }
          },
          "error-callback": () => {
            if (isMounted && onErrorRef.current) {
              onErrorRef.current()
            }
          },
          "expired-callback": () => {
            if (isMounted && onExpireRef.current) {
              onExpireRef.current()
            }
          },
        })
        widgetIdRef.current = id
      } catch (err) {
        console.error("Turnstile render error:", err)
      }
    }

    if (window.turnstile) {
      renderWidget()
    } else {
      const existingScript = document.getElementById("cf-turnstile-script")
      if (!existingScript) {
        const script = document.createElement("script")
        script.id = "cf-turnstile-script"
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        script.async = true
        script.defer = true
        script.onload = () => {
          if (isMounted) renderWidget()
        }
        document.head.appendChild(script)
      } else {
        existingScript.addEventListener("load", () => {
          if (isMounted) renderWidget()
        })
      }
    }

    return () => {
      isMounted = false
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current)
        } catch {}
        widgetIdRef.current = null
      }
    }
  }, [effectiveSiteKey, action, theme])

    return (
      <div className={`turnstile-container min-h-[65px] ${className}`}>
        <div ref={containerRef} />
      </div>
    )
  }
)
