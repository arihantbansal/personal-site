// Adapted from gpu-color's CPU runtime. License and attribution are in public/color.
import { buckets, dim, hidden, lab_scale, metrics, tensors } from "./model.json";

const encoder = new TextEncoder();

function tokenize(phrase: string): number[] {
	const ids = [];
	// Match Python str.split(), including its extra ASCII information separators.
	for (const word of phrase.toLowerCase().split(/[\p{White_Space}\u001c-\u001f]+/u)) {
		const characters = Array.from(`<${word}>`);
		for (let start = 0; start + 3 <= characters.length; start++) {
			const trigram = characters.slice(start, start + 3).join("");
			let hash = 2166136261;
			for (const byte of encoder.encode(trigram)) {
				hash = Math.imul(hash ^ byte, 16777619) >>> 0;
			}
			ids.push(hash % buckets);
		}
	}
	return ids;
}

export function createPredictor(bytes: ArrayBuffer) {
	if (bytes.byteLength !== metrics.weights_bytes)
		throw new Error("GPU Color weights are incomplete.");

	const [embedding, w1, b1, w2, b2] = tensors.map(({ offset, length, scale }) =>
		Float32Array.from(new Int8Array(bytes, offset, length), (value) => value * scale),
	);

	return (phrase: string) => {
		const ids = tokenize(phrase);
		const input = new Float32Array(dim);
		for (const id of ids) {
			for (let i = 0; i < dim; i++) input[i] += embedding[id * dim + i];
		}
		for (let i = 0; i < dim; i++) input[i] /= ids.length || 1;

		const intermediate = new Float32Array(hidden);
		for (let i = 0; i < hidden; i++) {
			let activation = b1[i];
			for (let j = 0; j < dim; j++) activation += w1[i * dim + j] * input[j];
			intermediate[i] = Math.max(0, activation);
		}

		const lab = Array.from(b2, (bias, channel) => {
			let value = bias;
			for (let i = 0; i < hidden; i++) value += w2[channel * hidden + i] * intermediate[i];
			return value * lab_scale;
		});
		return toHex(labToRgb(lab));
	};
}

function labToRgb([l, a, b]: number[]) {
	const fy = (l + 16) / 116;
	const white = [0.95047, 1, 1.08883];
	const xyz = [fy + a / 500, fy, fy - b / 200].map((value, index) => {
		const normalized = value > 6 / 29 ? value ** 3 : (value - 16 / 116) / 7.787;
		return normalized * white[index];
	});

	// Inverse of the exact sRGB matrix used by the Python evaluation.
	const inverse = [
		[3.240625477320053, -1.537207972210319, -0.498628598698248],
		[-0.96893071472932, 1.875756060885241, 0.041517523842954],
		[0.055710120445511, -0.204021050598487, 1.056995942254388],
	];
	return inverse.map((row) => {
		const linear = row.reduce((sum, coefficient, index) => sum + coefficient * xyz[index], 0);
		const srgb = linear > 0.0031308 ? 1.055 * linear ** (1 / 2.4) - 0.055 : 12.92 * linear;
		return Math.round(Math.min(1, Math.max(0, srgb)) * 255);
	});
}

function toHex(channels: number[]) {
	return `#${channels.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function parseCssColor(value: string) {
	// Context-dependent values have no single color outside a stylesheet.
	if (
		!CSS.supports("color", value) ||
		/\b(var|env|currentcolor|inherit|initial|unset|revert|light-dark)\b/i.test(value)
	) {
		return null;
	}

	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = 1;
	const context = canvas.getContext("2d");
	if (!context) return null;
	context.fillStyle = value;
	context.fillRect(0, 0, 1, 1);
	const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
	return toHex(alpha === 255 ? [r, g, b] : [r, g, b, alpha]);
}
