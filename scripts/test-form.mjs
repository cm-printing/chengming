import app from "../src/worker/index.ts"

// 模拟 D1 数据库
const recordedQueries = []
const mockDb = {
  prepare(query) {
    return {
      bind(...params) {
        return {
          async run() {
            recordedQueries.push({ query, params })
            return { success: true }
          },
        }
      },
    }
  },
}

const mockEnv = {
  DB: mockDb,
  ASSETS: {
    async fetch(req) {
      const url = new URL(req.url)
      if (url.pathname === "/404.html") {
        return new Response("<html><body>404 - 页面未找到</body></html>", {
          status: 200,
          headers: { "content-type": "text/html" },
        })
      }
      if (url.pathname === "/en/404/") {
        return new Response("<html><body>404 - Page Not Found</body></html>", {
          status: 200,
          headers: { "content-type": "text/html" },
        })
      }
      if (url.pathname === "/api/health" || url.pathname === "/api/contact") {
        return new Response("Not an asset", { status: 404 })
      }
      return new Response("Asset not found", { status: 404 })
    },
  },
  CF_TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
}

async function runTests() {
  console.log("=== 启动本地表单提交自动化测试 ===")
  let passed = 0
  let failed = 0

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`)
      passed++
    } else {
      console.error(`❌ FAIL: ${message}`)
      failed++
    }
  }

  // 测试 1: 健康检查
  {
    console.log("\n[Test 1] 接口健康检查 GET /api/health")
    const res = await app.request("/api/health", { method: "GET" }, mockEnv)
    const data = await res.json()
    assert(res.status === 200, "状态码为 200")
    assert(data.status === "ok", "返回 status 为 ok")
    assert(data.hasDb === true, "成功检测到 D1 数据库绑定")
  }

  // 测试 2: 完整合法表单提交
  {
    console.log("\n[Test 2] 正常用户合法表单提交 POST /api/contact")
    recordedQueries.length = 0
    const res = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "张",
          lastName: "工",
          email: "zhang.engineer@example.com",
          phone: "+86 13800138000",
          company: "诚铭智能包装测试部",
          message: "需要打样 500 本高端精装企业画册，采用 200g 超感纸 + 烫哑金工艺。",
          acceptTerms: true,
          source: "contact_page",
          turnstileToken: "XXXX.DUMMY.TOKEN.LOCAL",
        }),
      },
      mockEnv
    )
    const data = await res.json()
    assert(res.status === 200, "状态码为 200")
    assert(data.success === true, "返回 success: true")
    assert(recordedQueries.length === 1, "D1 数据库成功执行 INSERT 操作")
    if (recordedQueries[0]) {
      const p = recordedQueries[0].params
      assert(p[0] === "张" && p[1] === "工", "正确提取姓和名")
      assert(p[2] === "zhang.engineer@example.com", "正确提取邮箱")
      assert(p[3] === "+86 13800138000", "正确提取电话")
      assert(p[4] === "诚铭智能包装测试部", "正确提取公司名称")
    }
  }

  // 测试 3: 缺少必填字段（未同意条款 & 邮箱格式错误）
  {
    console.log("\n[Test 3] 校验失败拒绝提交（未同意服务条款）")
    const res = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "李",
          lastName: "四",
          email: "invalid-email-format",
          message: "测试错误内容",
          acceptTerms: false,
          turnstileToken: "XXXX.DUMMY.TOKEN",
        }),
      },
      mockEnv
    )
    const data = await res.json()
    assert(res.status === 400, "状态码应返回 400 Bad Request")
    assert(data.success === false, "返回 success: false")
    assert(!!data.fields?.email, "捕获到邮箱格式错误提示")
    assert(!!data.fields?.acceptTerms, "捕获到条款未同意提示")
  }

  // 测试 4: 蜜罐防刷检测（机器人填写隐藏字段）
  {
    console.log("\n[Test 4] 蜜罐防护拦截测试（机器人自动填写隐藏的 company_website）")
    recordedQueries.length = 0
    const res = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "Spam",
          lastName: "Bot",
          email: "spambot@auto-submitter.ru",
          message: "Buy cheap backlinks now!",
          acceptTerms: true,
          company_website: "https://spam-domain.xyz", // 机器人触碰蜜罐
          turnstileToken: "XXXX.DUMMY.TOKEN",
        }),
      },
      mockEnv
    )
    const data = await res.json()
    assert(res.status === 200, "蜜罐返回静默假成功 200（防止机器人猜测探测规则）")
    assert(data.success === true, "返回假成功")
    assert(recordedQueries.length === 0, "D1 数据库未记录任何垃圾数据（成功拦截）")
  }

  // 测试 5: 未提供 Turnstile 人机验证 Token
  {
    console.log("\n[Test 5] 缺失 Turnstile 人机校验 Token")
    const res = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: "王",
          lastName: "工",
          email: "wang@example.com",
          message: "咨询印艺打样服务流程",
          acceptTerms: true,
          turnstileToken: "", // 空 token
        }),
      },
      mockEnv
    )
    const data = await res.json()
    assert(res.status === 403, "状态码应返回 403 Forbidden")
    assert(data.success === false, "人机校验失败阻止提交")
  }

  // ----------------------------------------------------
  // Test 6: 404 智能多语言兜底拦截
  // ----------------------------------------------------
  {
    console.log("\n[Test 6] 404 页面多语言拦截测试")
    // 中文 404
    const resZh = await app.fetch(
      new Request("https://www.chengmingprinting.com/non-existent-page-zh"),
      mockEnv
    )
    const textZh = await resZh.text()
    assert(resZh.status === 404, "中文不存在页面返回 404 状态码")
    assert(textZh.includes("页面未找到"), "返回中文 404 模板页面")

    // 英文 404
    const resEn = await app.fetch(
      new Request("https://www.chengmingprinting.com/en/non-existent-page-en"),
      mockEnv
    )
    const textEn = await resEn.text()
    assert(resEn.status === 404, "英文不存在页面返回 404 状态码")
    assert(textEn.includes("Page Not Found"), "返回英文 404 模板页面")
  }

  console.log(`\n=== 测试总结: 通过 ${passed} 项，失败 ${failed} 项 ===`)
  if (failed > 0) {
    process.exit(1)
  }
}

runTests().catch((err) => {
  console.error("Test execution failed:", err)
  process.exit(1)
})
