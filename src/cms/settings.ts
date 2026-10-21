export const settingsCollection = {
  name: "settings",
  label: "全局设置 (Global Settings)",
  description: "管理网站全局的 SEO、企业凭据、导航和联系方式",
  i18n: true,
  files: [
    // --- 1. 基础信息与 SEO ---
    {
      name: "site_info",
      label: "网站基础与 SEO 凭据",
      file: "src/content/settings/site_info.json",
      i18n: true,
      fields: [
        {
          label: "网站名称 (Site Name)",
          name: "site_name",
          widget: "string",
          i18n: true,
        },
        {
          label: "企业法人/全称 (Organization Legal Name)",
          name: "legal_name",
          widget: "string",
          required: false,
          i18n: true,
          hint: "用于 Schema.org Organization 组织画像结构化数据",
        },
        {
          label: "企业品牌 LOGO (Brand Logo)",
          name: "logo",
          widget: "object",
          required: false,
          i18n: true,
          hint: "展示在顶部导航栏与页脚的企业官方 LOGO，代码内置保底降级",
          fields: [
            {
              label: "LOGO 图片文件",
              name: "image",
              widget: "image",
              required: true,
              i18n: "duplicate",
            },
            {
              label: "Alt 替代文本 (SEO)",
              name: "alt",
              widget: "string",
              required: false,
              i18n: true,
              default: "诚铭印刷 LOGO",
            },
          ],
        },
        {
          label: "网站主域名 (Site URL)",
          name: "site_url",
          widget: "string",
          i18n: "duplicate",
          hint: "例如：https://www.chengmingprint.com（末尾不加斜杠）",
        },
        {
          label: "全局标题后缀模板 (Title Template Suffix)",
          name: "title_template",
          widget: "string",
          default: "| 诚铭印刷 (Chengming Printing)",
          required: false,
          i18n: true,
          hint: "例如：| 诚铭印刷。最终标题渲染为：【页面名】+【标题后缀】",
        },
        {
          label: "默认 SEO 标题",
          name: "seo_title",
          widget: "string",
          i18n: true,
        },
        {
          label: "默认 SEO 描述",
          name: "seo_description",
          widget: "text",
          i18n: true,
        },
        {
          label: "默认分享图 (OG Image)",
          name: "seo_image",
          widget: "object",
          required: false,
          i18n: true,
          fields: [
            {
              label: "图片",
              name: "image",
              widget: "image",
              i18n: "duplicate",
            },
            { label: "Alt替代文本", name: "alt", widget: "string", i18n: true },
          ],
        },
        {
          label: "搜索引擎验证码 (Webmaster Verification)",
          name: "webmaster_verify",
          widget: "object",
          required: false,
          i18n: "duplicate",
          fields: [
            {
              label: "Google Search Console (HTML Tag Content)",
              name: "google",
              widget: "string",
              required: false,
              hint: "填写 google-site-verification 的 content 字符串",
            },
            {
              label: "Bing Webmaster (Content)",
              name: "bing",
              widget: "string",
              required: false,
            },
            {
              label: "百度搜索资源平台验证码 (Content)",
              name: "baidu",
              widget: "string",
              required: false,
            },
          ],
        },
      ],
    },

    // --- 2. 顶部导航栏 (多态/智能分段拼接) ---
    {
      name: "navigation",
      label: "顶部导航栏 (Navigation)",
      file: "src/content/settings/navigation.json",
      i18n: true,
      fields: [
        {
          label: "导航菜单 (Menu Items)",
          name: "menu",
          widget: "list",
          i18n: true,
          types: [
            // 类型 1：直达链接 (如首页、关于我们、联系我们)
            {
              label: "直达链接 (Single Link)",
              name: "single_link",
              fields: [
                {
                  label: "菜单名称 (Label)",
                  name: "label",
                  widget: "string",
                  i18n: true,
                },
                {
                  label: "跳转链接 (URL)",
                  name: "url",
                  widget: "string",
                  required: true,
                  i18n: "duplicate",
                  hint: "例如：/about-us 或 /contact",
                },
              ],
            },
            // 类型 2：智能下拉菜单 (支持 base_path 及子项 category/project 智能拼接)
            {
              label: "智能下拉菜单 (Dropdown Menu)",
              name: "dropdown",
              fields: [
                {
                  label: "父级菜单名称 (Label)",
                  name: "label",
                  widget: "string",
                  i18n: true,
                  hint: "例如：产品中心 (Products) 或 机器设备 (Machines)",
                },
                {
                  label: "模块基础路径 (Base Path)",
                  name: "base_path",
                  widget: "string",
                  required: true,
                  default: "/products",
                  i18n: "duplicate",
                  hint: "输入根目录路径，例如：/products 或 /machines。子项将在此路径基础上自动拼接",
                },
                {
                  label: "总览入口名称 (Overview Link Label)",
                  name: "overview_label",
                  widget: "string",
                  required: false,
                  i18n: true,
                  hint: "例如：查看全部 (View All)。若填写，下拉菜单顶部将输出直达 {base_path} 的总览链接",
                },
                {
                  label: "下拉子菜单列表 (Sub-items)",
                  name: "sub_menu",
                  widget: "list",
                  min: 1,
                  i18n: true,
                  types: [
                    // 子项类型 1：产品分类直连 (/category/{slug})
                    {
                      label: "产品分类 (Product Category)",
                      name: "category_link",
                      fields: [
                        {
                          label: "菜单显示名 (Label)",
                          name: "label",
                          widget: "string",
                          required: true,
                          i18n: true,
                          hint: "例如：精装画册与书籍",
                        },
                        {
                          label: "关联产品分类 (Category)",
                          name: "slug",
                          widget: "relation",
                          collection: "product_categories",
                          value_field: "{{slug}}",
                          display_fields: ["{{title}} ({{slug}})"],
                          search_fields: ["title", "{{slug}}"],
                          required: true,
                          i18n: "duplicate",
                          hint: "搜索并选择目标分类，自动拼接为 {base_path}/category/{slug}",
                        },
                      ],
                    },
                    // 子项类型 2：项目案例直连 (/project/{slug})
                    {
                      label: "项目案例 (Project Link)",
                      name: "project_link",
                      fields: [
                        {
                          label: "菜单显示名 (Label)",
                          name: "label",
                          widget: "string",
                          required: true,
                          i18n: true,
                          hint: "例如：故宫文创典藏项目",
                        },
                        {
                          label: "关联项目案例 (Project)",
                          name: "slug",
                          widget: "relation",
                          collection: "product_projects",
                          value_field: "{{slug}}",
                          display_fields: ["{{title}} ({{slug}})"],
                          search_fields: ["title", "{{slug}}"],
                          required: true,
                          i18n: "duplicate",
                          hint: "搜索并选择项目案例，自动拼接为 {base_path}/project/{slug}",
                        },
                      ],
                    },
                    // 子项类型 3：机器设备分类直连 (/category/{slug})
                    {
                      label: "设备分类 (Machine Category)",
                      name: "machine_category_link",
                      fields: [
                        {
                          label: "菜单显示名 (Label)",
                          name: "label",
                          widget: "string",
                          required: true,
                          i18n: true,
                          hint: "例如：平张胶印机",
                        },
                        {
                          label: "关联设备分类 (Category)",
                          name: "slug",
                          widget: "relation",
                          collection: "machine_categories",
                          value_field: "{{slug}}",
                          display_fields: ["{{title}} ({{slug}})"],
                          search_fields: ["title", "{{slug}}"],
                          required: true,
                          i18n: "duplicate",
                          hint: "搜索并选择设备分类，自动拼接为 {base_path}/category/{slug}",
                        },
                      ],
                    },
                    // 子项类型 4：技术动态分类直连 (/category/{slug})
                    {
                      label: "文章专栏分类 (Article Category)",
                      name: "article_category_link",
                      fields: [
                        {
                          label: "菜单显示名 (Label)",
                          name: "label",
                          widget: "string",
                          required: true,
                          i18n: true,
                          hint: "例如：印刷行业动态与行情",
                        },
                        {
                          label: "关联文章分类 (Category)",
                          name: "slug",
                          widget: "relation",
                          collection: "article_categories",
                          value_field: "{{slug}}",
                          display_fields: ["{{title}} ({{slug}})"],
                          search_fields: ["title", "{{slug}}"],
                          required: true,
                          i18n: "duplicate",
                          hint: "搜索并选择文章分类，自动拼接为 {base_path}/category/{slug}",
                        },
                      ],
                    },
                    // 子项类型 5：自定义链接 / 锚点
                    {
                      label: "自定义链接 (Custom Sublink)",
                      name: "custom_link",
                      fields: [
                        {
                          label: "链接显示名 (Label)",
                          name: "label",
                          widget: "string",
                          required: true,
                          i18n: true,
                        },
                        {
                          label: "链接地址 (Path / URL)",
                          name: "url",
                          widget: "string",
                          required: true,
                          i18n: "duplicate",
                          hint: "以 / 或 http 或 # 开头则独立生效；否则自动拼接为 {base_path}/{url}",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // --- 3. 页脚设置 (全面结构化与分栏) ---
    {
      name: "footer",
      label: "页脚设置 (Footer)",
      file: "src/content/settings/footer.json",
      i18n: true,
      fields: [
        // 品牌定位与公司简述
        {
          label: "企业品牌 Slogan",
          name: "slogan",
          widget: "string",
          i18n: true,
          default: "精工智印 · 毫厘质感 · 全球交付",
          hint: "展示在页脚品牌名称下方的一句话定位",
        },
        {
          label: "企业简述 (Company Bio)",
          name: "company_intro",
          widget: "text",
          i18n: true,
          hint: "简要介绍公司核心主营、设备实力与历史，有助于提升 E-E-A-T 专精权威度与关键词关联",
        },
        // 底部分栏导航组
        {
          label: "底部分栏导航 (Navigation Columns)",
          name: "columns",
          widget: "list",
          i18n: true,
          fields: [
            {
              label: "分栏标题 (Column Title)",
              name: "title",
              widget: "string",
              i18n: true,
              hint: "例如：产品与服务、先进设备、关于诚铭、技术动态",
            },
            {
              label: "分栏链接列表 (Links)",
              name: "links",
              widget: "list",
              i18n: true,
              fields: [
                {
                  label: "链接名称 (Label)",
                  name: "label",
                  widget: "string",
                  i18n: true,
                },
                {
                  label: "跳转链接 (URL)",
                  name: "url",
                  widget: "string",
                  required: true,
                  i18n: "duplicate",
                  hint: "例如：/products/category/hardcover 或 /about-us",
                },
              ],
            },
          ],
        },
        // 联系方式与服务时间
        {
          label: "联系邮箱 (Email)",
          name: "email",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "服务热线 (Phone)",
          name: "phone",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "服务时间 (Business Hours)",
          name: "business_hours",
          widget: "string",
          required: false,
          i18n: true,
          hint: "例如：周一至周六 08:30 - 18:00 (GMT+8)",
        },
        {
          label: "工厂/企业地址 (Address)",
          name: "address",
          widget: "string",
          required: false,
          i18n: true,
        },
        // 权威认证徽章
        {
          label: "资质与认证列表 (Certifications)",
          name: "certifications",
          widget: "list",
          required: false,
          i18n: true,
          hint: "例如：ISO 9001 质量管理体系认证、FSC 绿色森林认证、ISO 12647 色彩标准",
        },
        // 社交媒体与即时通讯
        {
          label: "社交媒体与即时通讯 (Socials)",
          name: "socials",
          widget: "list",
          required: false,
          i18n: true,
          fields: [
            {
              label: "平台名称",
              name: "platform",
              widget: "string",
              i18n: true,
              hint: "如：WhatsApp, WeChat, LinkedIn, YouTube",
            },
            {
              label: "平台链接 (URL)",
              name: "url",
              widget: "string",
              i18n: "duplicate",
            },
          ],
        },
        // 合规备案与版权
        {
          label: "版权信息 (Copyright)",
          name: "copyright",
          widget: "string",
          i18n: true,
          hint: "例如：© 2026 佛山市诚铭印刷有限公司. All rights reserved.",
        },
        {
          label: "ICP 备案号 (ICP Number)",
          name: "icp_beian",
          widget: "string",
          required: false,
          i18n: "duplicate",
          hint: "例如：粤ICP备2026001234号-1",
        },
        {
          label: "公安联网备案号 (Public Security Beian)",
          name: "gongan_beian",
          widget: "string",
          required: false,
          i18n: "duplicate",
          hint: "例如：粤公网安备 44060502000000号",
        },
        {
          label: "隐私政策链接 (Privacy Policy URL)",
          name: "privacy_url",
          widget: "string",
          default: "/privacy",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "服务条款链接 (Terms of Service URL)",
          name: "terms_url",
          widget: "string",
          default: "/terms",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
  ],
}
