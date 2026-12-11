import { next, rewrite } from "@vercel/functions";

export const config = { matcher: "/" };

// Only an explicit preference for Markdown should replace the HTML homepage.
function prefersMarkdown(accept: string) {
	const ranges = new Map<string, { order: number; q: number; utf8: boolean }>();
	for (const [order, entry] of accept.toLowerCase().split(",").entries()) {
		const [type, ...params] = entry.trim().split(/\s*;\s*/);
		const charset = params.find((param) => param.startsWith("charset="));
		if (charset && charset !== "charset=utf-8" && charset !== 'charset="utf-8"') continue;

		// Both representations are UTF-8. A matching charset outranks a bare media type.
		const previous = ranges.get(type);
		if (previous && (previous.utf8 || !charset)) continue;
		const weight = params.find((param) => param.startsWith("q="));
		const q = weight === undefined ? 1 : Number(weight.slice(2));
		ranges.set(type, { order, q: q >= 0 && q <= 1 ? q : 0, utf8: !!charset });
	}

	const markdown = ranges.get("text/markdown");
	if (!markdown?.q) return false;

	const html = ranges.get("text/html") ?? ranges.get("text/*") ?? ranges.get("*/*");
	if (!html) return true;
	if (markdown.q !== html.q) return markdown.q > html.q;
	return !ranges.has("text/html") || markdown.order < html.order;
}

export default function middleware(request: Request) {
	if (!prefersMarkdown(request.headers.get("accept") ?? "")) return next();
	return rewrite(new URL("/index.md", request.url));
}
