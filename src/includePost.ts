const includeDemo = import.meta.env.DEV || process.env.INCLUDE_DEMO === "true";
const demoId = /^(en|ru)\/demo(?:\.(?:md|mdx))?$/;

export function includePost(entry: { id: string }): boolean {
  return includeDemo || !demoId.test(entry.id);
}
