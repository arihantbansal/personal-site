import { site, type Paragraph } from "@/data/site";

const link = ({ label, href }: { label: string; href: string }) => `[${label}](${href})`;

function paragraph(parts: Paragraph) {
	return parts
		.map((part) => (typeof part === "string" ? part : "href" in part ? link(part) : part.label))
		.join("");
}

const intro = site.intro.map(paragraph).join("\n\n");

export const homeMarkdown = `# ${site.name}

${site.greeting}

${intro}

## Projects

${site.projects
	.map(({ name, href, description, detail, source }) =>
		[`### [${name}](${href})`, `${description} ${detail}`, link(source)].join("\n\n"),
	)
	.join("\n\n")}

## Interests

${site.outsideWork}

## Contact

${paragraph(site.closing)}

${site.socials.map(link).join(" · ")}
`;

export const llmsText = `# ${site.name}

> ${site.description}

${intro}

## Profile

- [Personal site](${site.url}): canonical profile, projects and contact links.
- [Homepage as Markdown](${site.url}index.md): the same profile with project details and sources.

## Projects

${site.projects.map(({ name, href, description }) => `- [${name}](${href}): ${description}`).join("\n")}

## Project sources

${site.projects.map(({ source }) => `- ${link(source)}`).join("\n")}

## Elsewhere

${[site.contact, ...site.socials].map((profile) => `- ${link(profile)}`).join("\n")}
`;
