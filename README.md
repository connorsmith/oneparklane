# oneparklane

Unofficial building website for One Park Lane (BCS1128), 170 West 1st Street, North Vancouver, BC. Live at **https://oneparklane.org**.

The site is a static [Astro](https://astro.build) site hosted on GitHub Pages. It includes:

- **Visitor guide**: directions, transit, parking, enterphone and deliveries
- **The building**: facts, map and amenities

> This site isn't affiliated with or endorsed by The Owners, Strata Plan BCS1128, its council or property manager.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run check
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the content rules.

## Project structure

```text
src/
  consts.ts             Site-wide settings (address, repo URL, nav)
  layouts/BaseLayout.astro
  pages/                index, about, visitors, about-this-site, 404
  styles/global.css
public/                 CNAME, favicon, robots.txt
.github/workflows/      deploy.yml (Pages), ci.yml (PR checks)
```

## Deployment & custom domain (one-time setup)

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. At your domain registrar for `oneparklane.org`, add:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `connorsmith.github.io`
3. In **Settings → Pages**, set the custom domain to `oneparklane.org`, then enable **Enforce HTTPS** once the certificate is issued.
4. (Recommended) [Verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) for your GitHub account.

Every push to `main` deploys automatically.
