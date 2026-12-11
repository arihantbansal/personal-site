export type Paragraph = readonly (
	| string
	| { label: string; href: string; brand?: "arcium" }
	| { label: string; action: "mods" }
)[];

const url = "https://arihantbansal.com/";
const gpuColorUrl = `${url}gpu-color/`;
const contact = { label: "DM me on X", href: "https://x.com/arihantbansal" };

export const site = {
	name: "Arihant Bansal",
	url,
	gpuColorUrl,
	description:
		"I’m an engineer tinkering with small open models and AI agents. I previously led developer tooling at Arcium.",
	greeting: "Hi, I’m Arihant.",
	intro: [
		[
			"I’ve always liked taking things apart to see how they work. I’d been playing Minecraft since middle school, and in high school I learned to code just so I could make ",
			{ label: "my own mods", action: "mods" },
			". I even sold a few.",
		],
		[
			"I studied electrical and electronics engineering at BITS Pilani in Goa, India. While I was still in college, I joined ",
			{ label: "Arcium", href: "https://www.arcium.com/", brand: "arcium" },
			" as employee #3.",
		],
		[
			"I spent three years there building a network for computing on encrypted data. I co-designed the protocol, wrote its core Solana programs and led the development and maintenance of all our developer tools.",
		],
		[
			"I’m a big believer in privacy and open source. I think what you do on your own computer should be yours, and you should be able to understand and change the software you run on it.",
		],
		[
			"These days I’m mostly tinkering with AI. I’ve been exploring how models work under the hood, post-training small open models and figuring out how to build better agents. I’m particularly excited about how much we’ll be able to do with models we can run and modify ourselves.",
		],
	] satisfies Paragraph[],
	projects: [
		{
			id: "inkling-extract",
			name: "Inkling Extract",
			href: "https://github.com/arihantbansal/inkling-extract",
			source: {
				label: "Inkling Extract weights on Hugging Face",
				href: "https://huggingface.co/arihantbansal/inkling-2-mini-extract",
			},
			description:
				"Inspired by Cloudflare’s Clairic, I post-trained Inkling 2 Mini to build a System One extraction model.",
			detail:
				"On one test invoice, it worked out the total in a single pass. $1,950 + $97.50 tax + $120 shipping = $2,167.50.",
		},
		{
			id: "looped-lens-challenge",
			name: "Looped Lens Challenge",
			href: "https://x.com/arihantbansal/status/2130652698055975034",
			source: {
				label: "NDIF’s Phase 1 results",
				href: "https://ndif.us/looped-lens-challenge/#phase-1",
			},
			description: "I placed second worldwide in Phase 1 of NDIF’s interpretability challenge.",
			detail: "The task was to uncover a step Inkling worked out but never wrote down.",
		},
		{
			id: "gpu-color",
			name: "GPU Color",
			href: gpuColorUrl,
			detail: "The browser handles standard CSS colors directly.",
			source: {
				label: "GPU Color source code",
				href: "https://github.com/arihantbansal/gpu-color",
			},
			description:
				"A 43 KB neural network that turns color descriptions into hex codes, right in your browser.",
		},
	] as const,
	color: {
		examples: [
			"bubblegum pink",
			"ocean blue",
			"Minecraft grass",
			"sunset orange",
			"mint ice cream",
			"cricket ball red",
			"Arcium purple",
			"electric violet",
			"moss green",
			"rainy afternoon",
			"Babbage brass",
			"dusty rose",
			"lavender sky",
		],
		label: "Describe a color",
		shuffle: "Try another color",
		error: "The color model couldn’t load. Reload the page to try again.",
	},
	outsideWork:
		"I play basketball, cricket and an unreasonable amount of Battlefield 6. I grew up reading Alex Rider and still love a good spy thriller.",
	closing: [
		"I’m figuring out what to work on next. If you’re building something interesting or just want to chat, ",
		contact,
		".",
	] satisfies Paragraph,
	socials: [
		{ label: "GitHub", href: "https://github.com/arihantbansal" },
		{ label: "LinkedIn", href: "https://linkedin.com/in/arihantbansal" },
	],
	contact,
	woodcut: {
		src: "/difference-engine.jpg",
		alt: "Rows of interlocking gears and numbered wheels in the Difference Engine.",
		width: 1600,
		height: 533,
		credit: "Part of Charles Babbage’s Difference Engine No. 1, from an 1853 woodcut.",
		rollLabel: "Roll for another fact about the Difference Engine",
		// Sources: Science Museum and Computer History Museum.
		facts: [
			"The full engine would have stood about eight feet tall and weighed four tons. The models I post-train run on my laptop.",
			"“I wish to God these calculations had been executed by steam,” Babbage said in 1821, sick of errors in tables worked out by hand.",
			"This is just one-seventh of the engine. Built in 1832 from about 2,000 parts, it still works.",
			"It could only add. Cranked by hand, it built whole tables of numbers out of nothing but addition.",
			"The British government spent £17,500 on it, about the price of 22 steam locomotives. It was never finished.",
			"Work stopped in 1833 in a fight over paying to move the toolmaker’s workshop. About 12,000 unused parts were melted down for scrap.",
			"In 1991 the Science Museum built Babbage’s Difference Engine No. 2 from his drawings, to see if it would have worked. It did.",
		],
	},
};
