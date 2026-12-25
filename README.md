# Luxury Edge Storefront Factory

A functional, API-key-free static commerce starter that generates independently branded luxury storefronts from one shared catalog.

## What works out of the box

- Multi-brand static HTML generation with Node.js only
- Shared JSON catalog and per-brand configuration
- Local deterministic “AI-style” brand copy generator with no external API
- Product pages, collection pages, homepage, robots.txt and XML sitemap
- Product, Organization, WebSite and Breadcrumb JSON-LD
- Canonical, Open Graph and description metadata
- Responsive accessible storefront styling
- SEO/content validation, automated tests and local preview server
- GitHub Actions continuous integration
- Optional S3 + CloudFront Terraform deployment

## Requirements

- Node.js 20 or newer
- No npm install and no API keys for local use

## Start

```bash
npm run setup
npm run build
npm run test
npm run preview
```

Open `http://localhost:4173/maison-aurelia/`.

## Add a brand

```bash
node scripts/create-brand.mjs "Atelier Celeste" atelier-celeste
npm run build
```

Edit `brands/atelier-celeste.json` to customize its domain, positioning and theme.

## Optional AWS deployment

The generated `dist/` directory can be synchronized to the private S3 bucket provisioned in `infrastructure/terraform`. AWS credentials are the only credentials needed for deployment.

```bash
cd infrastructure/terraform
terraform init
terraform apply
aws s3 sync ../../dist s3://YOUR_BUCKET --delete
```

## AI integration philosophy

The default branding engine is deterministic and local. It creates usable draft copy without sending catalog or brand data to an external service. Optional provider adapters can later replace `scripts/lib/brand-engine.mjs`, but the core project never requires an AI API key.

## Important production note

This repository is a static product-discovery layer, not a payment processor. Configure `checkoutUrl` for a hosted checkout provider before accepting transactions.
