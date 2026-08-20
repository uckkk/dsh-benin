import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "贝宁国";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 贝宁（Benin）的首都、人口（万）、货币与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Benin（贝宁）", capital: "波多诺伏", population_wan: 1340, currency: "XOF", continent: "非洲" } }))(args),
  }));
}

export { apply, inject, name };
