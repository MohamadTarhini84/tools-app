export interface ToolEntry {
  slug: string;
  name: string;
  desc: string;
  icon: string; // SVG path (stroke, 24x24 viewBox)
}

export interface CategoryConfig {
  key: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  color: "blue" | "violet" | "rose";
  basePath: string;
  tools: ToolEntry[];
}

export const CATEGORIES: CategoryConfig[] = [
  {
    key: "images",
    title: "Image Tools",
    shortDesc: "Optimize, edit, convert, or clean your photos with a complete set of image tools.",
    fullDesc: "Resize, crop, compress, rotate, convert formats, and mirror — everything you need to transform your images without installing software.",
    color: "blue",
    basePath: "/tools/images",
    tools: [
      {
        slug: "resize",
        name: "Resize",
        desc: "Scale your image to exact pixel dimensions.",
        icon: "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15",
      },
      {
        slug: "crop",
        name: "Crop",
        desc: "Extract a specific rectangular region from your image.",
        icon: "M6.75 3v11.25M3 6.75h11.25m0 0V21m0-14.25H21",
      },
      {
        slug: "compress",
        name: "Compress",
        desc: "Reduce file size while preserving visual quality.",
        icon: "M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25",
      },
      {
        slug: "rotate",
        name: "Rotate",
        desc: "Rotate clockwise by 90°, 180°, or 270°.",
        icon: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99",
      },
      {
        slug: "convert-format",
        name: "Convert Format",
        desc: "Convert between JPEG, PNG, WebP, and AVIF.",
        icon: "M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5",
      },
      {
        slug: "mirror",
        name: "Mirror",
        desc: "Flip your image horizontally or vertically.",
        icon: "M12 3v18M3.75 7.5l4.5-4.5 4.5 4.5M3.75 16.5l4.5 4.5 4.5-4.5",
      },
    ],
  },
  {
    key: "pdf",
    title: "PDF Tools",
    shortDesc: "Edit, merge, split, and manage your PDFs with fast, reliable tools.",
    fullDesc: "Professional PDF processing: merge multiple documents, split by pages, rotate, extract page ranges, edit metadata, fill form fields, and add text overlays — all in-browser.",
    color: "rose",
    basePath: "/tools/pdf",
    tools: [
      {
        slug: "merge",
        name: "Merge",
        desc: "Combine multiple PDF files into a single document.",
        icon: "M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3",
      },
      {
        slug: "split",
        name: "Split",
        desc: "Extract specific pages into a new PDF file.",
        icon: "M7.5 21 12 21 12 3M12 3l4.5 4.5M12 3 7.5 7.5",
      },
      {
        slug: "rotate",
        name: "Rotate Pages",
        desc: "Rotate specific pages by 90°, 180°, or 270°.",
        icon: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99",
      },
      {
        slug: "extract",
        name: "Extract Pages",
        desc: "Get a contiguous page range as a new PDF.",
        icon: "M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15m0-3-3-3m0 0-3 3m3-3V15",
      },
      {
        slug: "metadata",
        name: "Edit Metadata",
        desc: "Update title, author, subject, and other fields.",
        icon: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z",
      },
      {
        slug: "fill-form",
        name: "Fill Form",
        desc: "Populate named PDF form fields programmatically.",
        icon: "m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10",
      },
      {
        slug: "add-image-text",
        name: "Add Text",
        desc: "Stamp text onto the first page at a chosen position.",
        icon: "M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
      },
    ],
  },
  {
    key: "devtools",
    title: "Dev Tools",
    shortDesc: "Developer tools to format, validate, and minify code instantly.",
    fullDesc: "Beautify and minify JavaScript, TypeScript, CSS, HTML, and JSON — validate schemas with AJV, compress with Terser and cssnano, all without leaving your browser.",
    color: "violet",
    basePath: "/tools/devtools",
    tools: [
      {
        slug: "beautify",
        name: "Beautify Code",
        desc: "Format and prettify your code with Prettier.",
        icon: "m9.813 15.904 9-18.748M9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09L9 18.75Zm0 0L18 9",
      },
      {
        slug: "prettier-minify",
        name: "Minify Code",
        desc: "Compress code by removing whitespace using Prettier.",
        icon: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
      },
      {
        slug: "validate-json",
        name: "Validate JSON",
        desc: "Check a JSON object against a JSON Schema.",
        icon: "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
      },
      {
        slug: "minify-js",
        name: "Minify JS",
        desc: "Terser compression — full mangle and compress.",
        icon: "M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z",
      },
      {
        slug: "minify-css",
        name: "Minify CSS",
        desc: "cssnano compression for optimal bundle size.",
        icon: "M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z",
      },
      {
        slug: "minify-html",
        name: "Minify HTML",
        desc: "Remove whitespace and comments from HTML.",
        icon: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
      },
    ],
  },
];

export type CategoryKey = "images" | "pdf" | "devtools";
