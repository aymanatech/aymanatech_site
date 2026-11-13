import { defineType, defineField } from "sanity";

const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "kind",
      title: "Content type",
      type: "string",
      options: { list: [{ title: "Blog post", value: "blog" }, { title: "Guide", value: "guide" }], layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "metaDescription", title: "SEO description", type: "text", rows: 3, validation: (rule) => rule.required().max(160) }),
    defineField({ name: "tag", title: "Category tag", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Publication date", type: "datetime", validation: (rule) => rule.required() }),
    defineField({ name: "readTime", title: "Reading time", type: "string", description: 'For example, "6 min read"' }),
    defineField({ name: "author", title: "Author", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "sections",
      title: "Article sections",
      type: "array",
      of: [
        defineType({
          name: "articleSection",
          title: "Section",
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [{ type: "text" }] }),
            defineField({ name: "list", title: "Bullet list", type: "array", of: [{ type: "string" }] }),
          ],
          preview: { select: { title: "heading" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "kind", media: "author" } },
});

export const schemaTypes = [article];
