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

    // --- 2. 顶部导航栏 (多态/可变类型) ---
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
                },
              ],
            },
            {
              label: "下拉菜单 (Dropdown Menu)",
              name: "dropdown",
              fields: [
                {
                  label: "父级菜单名称 (Label)",
                  name: "label",
                  widget: "string",
                  i18n: true,
                },
                {
                  label: "下拉子菜单 (Sub-items)",
                  name: "sub_menu",
                  widget: "list",
                  min: 1,
                  i18n: true,
                  fields: [
                    {
                      label: "子菜单名称",
                      name: "label",
                      widget: "string",
                      i18n: true,
                    },
                    {
                      label: "子菜单链接",
                      name: "url",
                      widget: "string",
                      required: true,
                      i18n: "duplicate",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // --- 3. 页脚设置 ---
    {
      name: "footer",
      label: "页脚设置 (Footer)",
      file: "src/content/settings/footer.json",
      i18n: true,
      fields: [
        {
          label: "版权信息 (Copyright)",
          name: "copyright",
          widget: "string",
          i18n: true,
          hint: "例如：© 2026 诚铭印刷. All rights reserved.",
        },
        {
          label: "联系邮箱 (Email)",
          name: "email",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "联系电话 (Phone)",
          name: "phone",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "公司地址 (Address)",
          name: "address",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "社交媒体 (Social Links)",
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
              hint: "如：WhatsApp, LinkedIn, WeChat",
            },
            {
              label: "平台链接",
              name: "url",
              widget: "string",
              i18n: "duplicate",
            },
          ],
        },
      ],
    },
  ],
}
