import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { colors, timeIntervals } from '../../functions.ts';

const directory = dirname(fileURLToPath(import.meta.url));

const template = readFileSync(
	join(directory, 'light.template.svg'),
	'utf8',
);

for (const { value: color, hex } of colors) {
	const coloredTemplate = template.replaceAll('{{COLOR}}', hex);
	const staticTemplate = coloredTemplate.replace(/<animate\b[\s\S]*?\/>/g, '');

	// Generate the switched-on light.
	writeFileSync(
		join(directory, `light.${color}.on.svg`),
		staticTemplate
			.replace('fill="url(#glow)" opacity="0"', 'fill="url(#glow)" opacity="1"')
			.replace('fill="#000000" opacity="0.65"', 'fill="#000000" opacity="0"'),
	);

	// Generate the switched-off light.
	writeFileSync(
		join(directory, `light.${color}.off.svg`),
		staticTemplate,
	);

	// Generate the animated lights.
	for (const { value: interval } of timeIntervals) {
		writeFileSync(
			join(directory, `light.${color}.${interval}.svg`),
			coloredTemplate.replaceAll('{{DURATION}}', String(interval * 2)),
		);
	}
}

console.log(`Generated ${colors.length * (timeIntervals.length + 2)} light icons.`);