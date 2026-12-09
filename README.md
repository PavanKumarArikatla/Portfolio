# Pavan Kumar Arikatla — Portfolio

A responsive personal portfolio built with React, TypeScript, and Vite. It presents selected projects, work experience, technical skills, contact links, and a downloadable resume.

## Requirements

- Node.js
- npm

## Getting started

```bash
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run Oxlint |
| `npm run typecheck` | Run the strict TypeScript check |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Preview the production build locally |

## Content and assets

- Portfolio content is maintained in `src/data/resume.ts`.
- React components are in `src/components/`.
- Global styles are in `src/index.css` and `src/portfolio.css`.
- Static files, including the portrait and resume PDF, are served from `public/`.

## Deployment architecture

The planned production setup uses a private S3 bucket for the built files and CloudFront as the public HTTPS entry point. Configure CloudFront with an Origin Access Control (OAC) so visitors cannot access the bucket directly. Use the S3 REST origin, not S3 static website hosting.

The GitHub Actions workflow in `.github/workflows/ci.yml`:

1. Runs on pull requests and pushes to `main`.
2. Installs from the lockfile, lints, type-checks, and builds the site.
3. On `main`, can upload the build to S3 and invalidate CloudFront after AWS deployment is configured.

Deployment is disabled until the repository variable `AWS_DEPLOY_ENABLED` is set to `true`. To enable it, first configure the AWS resources and GitHub OIDC role, then add these repository settings:

| Name | GitHub setting | Value |
| --- | --- | --- |
| `AWS_REGION` | Actions variable | S3 and IAM region, for example `ap-south-1` |
| `S3_BUCKET` | Actions variable | Name of the private bucket containing the site |
| `CLOUDFRONT_DISTRIBUTION_ID` | Actions variable | ID of the CloudFront distribution |
| `AWS_DEPLOY_ENABLED` | Actions variable | Set to `true` only after the settings and role are ready |
| `AWS_ROLE_ARN` | Actions secret | ARN of the IAM role that GitHub Actions can assume with OIDC |

Restrict the IAM role trust policy to this repository and the `main` branch. Grant it only the S3 sync permissions for the site bucket and permission to create invalidations for this CloudFront distribution. Do not store long-lived AWS access keys in GitHub.

Run `npm run build` locally to create `dist/`. The site uses root-relative asset URLs, so the CloudFront distribution should serve the site from the domain root. A custom domain and DNS can be added later.
