import { expect, test } from "bun:test";
import middleware from "../middleware";

const home = "https://arihantbansal.com/";

test.each([
	["*/*"],
	["text/html, application/xhtml+xml, */*;q=0.8"],
	["text/markdownish"],
	["text/markdown;charset=iso-8859-1"],
	["text/markdown, text/markdown;charset=utf-8;q=0, text/html;q=0.5"],
	["text/markdown;charset=utf-8;q=0, text/markdown, text/html;q=0.5"],
	["text/markdown;q=0, */*"],
	["text/html, text/markdown;q=0.2"],
	["text/markdown;q=0.4, text/*;q=0.8"],
	["text/html, text/markdown"],
])("keeps HTML for %s", (accept) => {
	const response = middleware(new Request(home, { headers: { accept } }));
	expect(response.headers.get("x-middleware-rewrite")).toBeNull();
});

test.each([
	["text/markdown"],
	['text/markdown;q=0, text/markdown;charset="UTF-8", text/html;q=0.5'],
	["Text/Markdown; charset=utf-8"],
	["text/markdown, text/html, */*"],
	["text/html;q=0.5, text/markdown;q=0.9"],
])("serves the Markdown homepage for %s", (accept) => {
	const response = middleware(new Request(home, { headers: { accept } }));
	expect(response.headers.get("x-middleware-rewrite")).toBe(home + "index.md");
});
