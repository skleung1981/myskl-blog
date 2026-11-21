# MysklDeveloperBlog

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.7.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Writing posts

Posts are Markdown files in `content/posts/<slug>.md`. The file name becomes the URL (`/posts/<slug>`).

```markdown
---
title: Learning Terraform
date: 2026-11-15 # yyyy-MM-dd; add THH:mm to order posts on the same day
tag: DevOps
category: tech # tech | life
summary: Optional. Defaults to the first paragraph.
---

Body in Markdown. Fenced code blocks are highlighted at build time.

![Describe the image](/posts/learning-terraform/diagram.png)
```

Put images in `public/posts/<slug>/`. Alt text is required.

`scripts/build-posts.mjs` compiles the posts into `src/app/data/generated/` (gitignored). It runs automatically before `npm start`, `npm run build*` and `npm test`. It fails on bad frontmatter, missing alt text or missing images. When you run `ng serve` directly, also run `npm run posts:watch` to rebuild posts as you edit them.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
