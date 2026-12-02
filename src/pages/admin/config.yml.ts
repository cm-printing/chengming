import { stringify } from "yaml"
import { config } from "@/cms/main"

export function GET() {
  const schemaComment =
    "# yaml-language-server: $schema=https://unpkg.com/@sveltia/cms/schema/sveltia-cms.json\n"

  return new Response(schemaComment + stringify(config), {
    headers: {
      "Content-Type": "text/yaml; charset=utf-8",
    },
  })
}
