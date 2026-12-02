import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import mdKatexModule from "@vscode/markdown-it-katex";
import metadata from "./_data/metadata.js";

// the katex plugin is CommonJS, so the function hangs off .default
const mdKatex = mdKatexModule.default;

// this turns ![alt](src "title") into a <figure> with a <figcaption>
// built from the image title
function imageFigcaption(md) {
  md.core.ruler.push("image_figcaption", (state) => {
    const tokens = state.tokens;

    for (let i = 0; i < tokens.length; i++) {
      const inline = tokens[i];

      if (
        inline.type !== "inline" ||
        tokens[i - 1]?.type !== "paragraph_open" ||
        tokens[i + 1]?.type !== "paragraph_close" ||
        inline.children.length !== 1 ||
        inline.children[0].type !== "image"
      ) continue;

      const image = inline.children[0];
      const titleIdx = image.attrIndex("title");
      if (titleIdx < 0) continue;

      const caption = image.attrs[titleIdx][1];
      image.attrs.splice(titleIdx, 1);

      tokens[i - 1].tag = "figure";
      tokens[i + 1].tag = "figure";

      const figcaption = new state.Token("html_inline", "", 0);
      figcaption.content = `<figcaption>${md.utils.escapeHtml(caption)}</figcaption>`;
      inline.children.push(figcaption);
    }
  });
}

// renders $inline$ and $$display$$ math with KaTeX at build time
function mathTypesetting(md) {
  md.use(mdKatex, { throwOnError: false });

  for (const rule of ["math_block", "math_inline_block", "math_inline_bare_block"]) {
    const render = md.renderer.rules[rule];
    if (!render) continue;

    md.renderer.rules[rule] = (...args) =>
      `<div class="math-scroll" tabindex="0">${render(...args)}</div>`;
  }
}

// wraps markdown tables in a scrollable container so wide tables don't
// blow out the page width (raw HTML tables, like .album-table, are untouched)
function tableScroll(md) {
  md.renderer.rules.table_open = (tokens, idx, options, _env, self) =>
    `<div class="table-scroll" tabindex="0">${self.renderToken(tokens, idx, options)}`;
  md.renderer.rules.table_close = (tokens, idx, options, _env, self) =>
    `${self.renderToken(tokens, idx, options)}</div>`;
}

// removes KaTeX visual layer
const KATEX_HTML_OPEN = "<span class=\"katex-html\" aria-hidden=\"true\">";

function stripKatexHtml(html) {
  if (typeof html !== "string" || !html.includes(KATEX_HTML_OPEN)) return html;

  let out = "";
  let cursor = 0;
  let start;

  while ((start = html.indexOf(KATEX_HTML_OPEN, cursor)) !== -1) {
    let depth = 0;
    let i = start;
    let end = -1;

    while (i < html.length) {
      if (html.startsWith("<span", i)) {
        depth++;
        i += "<span".length;
      } else if (html.startsWith("</span>", i)) {
        depth--;
        i += "</span>".length;
        if (depth === 0) { end = i; break; }
      } else {
        i++;
      }
    }

    if (end === -1) return html;

    out += html.slice(cursor, start);
    cursor = end;
  }

  return out + html.slice(cursor);
}

export default function (eleventyConfig) {
  // --- content ------------------------------------------------------------
  eleventyConfig.addPreprocessor("dontPublishDrafts", "*", (data, content) => {
    if (data.page.filePathStem.startsWith("/posts/") && !data.published) {
      if (process.env.ELEVENTY_RUN_MODE === "serve") {
        const draftBanner = "<p class=\"draft-banner\">draft - not published</p>\n\n";
        return `${draftBanner}${content}`;
      } else {
        return false;
      }
    }
  });

  // --- passthrough --------------------------------------------------------
  eleventyConfig.addPassthroughCopy("media/**/*.{jpg,jpeg,png,webp,gif,mp4}");
  eleventyConfig.addPassthroughCopy("css");

  // self-hosted KaTeX assets
  eleventyConfig.addPassthroughCopy({
    "node_modules/katex/dist/katex.min.css": "css/katex.min.css",
    "node_modules/katex/dist/fonts/*.woff2": "css/fonts",
  });

  // --- plugins ------------------------------------------------------------
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: {
      name: "posts",
      limit: 20,
    },
    metadata: {
      language: metadata.language,
      title: metadata.title,
      subtitle: metadata.description,
      base: metadata.url + "/",
      author: {
        name: metadata.author.name,
      },
    },
  });

  // build-time Prism highlighting for fenced code blocks
  eleventyConfig.addPlugin(syntaxHighlight, {
    preAttributes: { tabindex: 0 },
  });

  const renderTransforms =eleventyConfig.getFilter("renderTransforms");
  eleventyConfig.addFilter("renderTransforms", async function (content, ...args) {
    return stripKatexHtml(await renderTransforms.call(this, content, ...args));
  });

  // --- filters ------------------------------------------------------------
  eleventyConfig.addFilter("readableDate", (d) =>
    d.toLocaleDateString("en-CA", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC"
    })
  );

  eleventyConfig.addFilter("dateToISO", (d) => d.toISOString());

  // --- shortcodes ---------------------------------------------------------
  // for the 88x31 button wall on the /about page
  eleventyConfig.addPairedShortcode("buttons", (content) =>
    `<div class="button-wall">${content}</div>`
  );
  eleventyConfig.addShortcode("button", (src, href, alt = "") => {
    const img = `<img src="${src}" alt="${alt}" width="88" height="31" loading="lazy">`;
    return href ? `<a href="${href}">${img}</a>` : img;
  });

  // --- markdown -----------------------------------------------------------
  eleventyConfig.amendLibrary("md", imageFigcaption);
  eleventyConfig.amendLibrary("md", mathTypesetting);
  eleventyConfig.amendLibrary("md", tableScroll);

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    },
    markdownTemplateEngine: "njk"
  };
}
