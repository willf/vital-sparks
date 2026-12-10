import markdownIt from "markdown-it";
import footnote from "markdown-it-footnote";

export default function (eleventyConfig) {
  const md = markdownIt({ html: true }).use(footnote);
  // Render footnote markers as "1" instead of "[1]"
  md.renderer.rules.footnote_caption = (tokens, idx) => {
    const n = Number(tokens[idx].meta.id + 1).toString();
    return tokens[idx].meta.subId > 0 ? `${n}:${tokens[idx].meta.subId}` : n;
  };
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addPassthroughCopy("media");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("editing.md");
  eleventyConfig.ignores.add("style-guide.md");

  eleventyConfig.addCollection("essays", (api) =>
    api
      .getFilteredByGlob("essays/*.md")
      .filter((e) => e.data.status !== "draft")
      .sort((a, b) => b.inputPath.localeCompare(a.inputPath))
  );

  return {
    dir: { input: ".", includes: "_includes", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
