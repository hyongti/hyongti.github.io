// tina/config.ts
import { defineConfig } from "tinacms";
var branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
var config_default = defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      {
        name: "post",
        label: "Blog Posts",
        path: "posts",
        format: "mdx",
        fields: [
          {
            type: "string",
            name: "slug",
            label: "Slug (\uD30C\uC77C\uBA85, \uC601\uBB38\uC73C\uB85C \uC785\uB825)",
            required: true
          },
          {
            type: "string",
            name: "title",
            label: "Title",
            required: true
          },
          {
            type: "string",
            name: "date",
            label: "Date",
            required: true
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            required: true
          },
          {
            type: "string",
            name: "series",
            label: "\uC2DC\uB9AC\uC988 (\uC120\uD0DD\uC0AC\uD56D)"
          },
          {
            type: "number",
            name: "seriesOrder",
            label: "\uC2DC\uB9AC\uC988 \uB0B4 \uC21C\uC11C (\uC120\uD0DD\uC0AC\uD56D)"
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
            templates: [
              {
                name: "LinkCard",
                label: "Link Card",
                fields: [
                  {
                    name: "url",
                    label: "URL",
                    type: "string",
                    required: true
                  },
                  {
                    name: "title",
                    label: "Title (\uC218\uB3D9 \uC785\uB825, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "string"
                  },
                  {
                    name: "description",
                    label: "Description (\uC218\uB3D9 \uC785\uB825, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "string"
                  },
                  {
                    name: "image",
                    label: "Image URL (\uC218\uB3D9 \uC785\uB825, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "string"
                  }
                ]
              },
              {
                name: "YouTube",
                label: "YouTube",
                fields: [
                  {
                    name: "id",
                    label: "Video ID (\uC608: dQw4w9WgXcQ)",
                    type: "string",
                    required: true
                  },
                  {
                    name: "start",
                    label: "\uC2DC\uC791 \uC2DC\uAC04 (\uCD08, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "number"
                  },
                  {
                    name: "end",
                    label: "\uB05D \uC2DC\uAC04 (\uCD08, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "number"
                  }
                ]
              },
              {
                name: "Video",
                label: "Video",
                fields: [
                  {
                    name: "src",
                    label: "\uB3D9\uC601\uC0C1 \uACBD\uB85C (\uC608: /uploads/coderain.mp4)",
                    type: "string",
                    required: true
                  },
                  {
                    name: "caption",
                    label: "\uCEA1\uC158 (\uC120\uD0DD\uC0AC\uD56D)",
                    type: "string"
                  }
                ]
              },
              {
                name: "Callout",
                label: "Callout (\uAC15\uC870 \uC0C1\uC790)",
                fields: [
                  {
                    name: "icon",
                    label: "\uC544\uC774\uCF58 (\uC774\uBAA8\uC9C0, \uC120\uD0DD\uC0AC\uD56D)",
                    type: "string"
                  },
                  {
                    name: "children",
                    label: "\uB0B4\uC6A9",
                    type: "rich-text"
                  }
                ]
              }
            ]
          }
        ],
        ui: {
          filename: {
            readonly: true,
            slugify: (values) => {
              if (!values?.slug) return "untitled";
              return values.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
            }
          },
          router: ({ document }) => `/posts/${document._sys.filename}`
        }
      }
    ]
  }
});
export {
  config_default as default
};
