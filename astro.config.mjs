// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightThemeRapide from "starlight-theme-rapide";
// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      plugins: [starlightThemeRapide()],
      title: "Passup",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight"
        }
      ],
      sidebar: [
        {
          label: "Introduction",
          slug: "introduction"
        },
        {
          label: "Getting Started",
          slug: "getting-started"
        },

        {
          label: "Deployment",
          slug: "deployment"
        },
        {
          label: "Subdomains & Path Prefixes",
          slug: "subdomain"
        },
        {
          label: "Example",
          slug: "example"
        },
        { label: "Security", slug: "security" },
        { label: "Firewall", slug: "firewall" }
      ]
    })
  ]
});
