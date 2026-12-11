import type { APIRoute } from "astro";
import { site } from "@/data/site";

// GPU Color is served through a Vercel rewrite, outside Astro's page collection.
const urls = [site.url, site.gpuColorUrl];

export const GET: APIRoute = () =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
