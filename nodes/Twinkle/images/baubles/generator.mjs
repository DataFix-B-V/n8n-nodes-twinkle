import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { colors } from '../../functions.ts';

const directory = dirname(fileURLToPath(import.meta.url));

const template = readFileSync(
	join(directory, 'bauble.template.svg'),
	'utf8',
);

const sparkles = `
	<!-- Large sparkle -->
	<g opacity="0">
		<path d="M22 18 Q23 28 32 29 Q23 30 22 40
			Q21 30 12 29 Q21 28 22 18 Z"
			fill="#fff8d6"/>

		<animate attributeName="opacity"
			values="0;1;0;0"
			keyTimes="0;0.2;0.45;1"
			dur="2500ms"
			repeatCount="indefinite"/>
	</g>

	<!-- Medium sparkle -->
	<g opacity="0">
		<path d="M44 30 Q45 37 51 38 Q45 39 44 46
			Q43 39 37 38 Q43 37 44 30 Z"
			fill="#ffffff"/>

		<animate attributeName="opacity"
			values="0;1;0;0"
			keyTimes="0;0.2;0.45;1"
			begin="800ms"
			dur="2500ms"
			repeatCount="indefinite"/>
	</g>

	<!-- Small sparkle -->
	<g opacity="0">
		<path d="M31 45 Q32 50 37 51 Q32 52 31 57
			Q30 52 25 51 Q30 50 31 45 Z"
			fill="#fff8d6"/>

		<animate attributeName="opacity"
			values="0;1;0;0"
			keyTimes="0;0.2;0.45;1"
			begin="1600ms"
			dur="2500ms"
			repeatCount="indefinite"/>
	</g>
`;

const states = [
	{ name: 'on', darkness: '0', reflection: '0.35', sparkles: '' },
	{ name: 'off', darkness: '0.65', reflection: '0.12', sparkles: '' },
	{ name: 'animated', darkness: '0', reflection: '0.35', sparkles },
];

for (const { value: color, hex } of colors) {
	for (const state of states) {
		writeFileSync(
			join(directory, `bauble.${color}.${state.name}.svg`),
			template
				.replaceAll('{{COLOR}}', hex)
				.replaceAll('{{DARKNESS}}', state.darkness)
				.replaceAll('{{REFLECTION}}', state.reflection)
				.replaceAll('{{SPARKLES}}', state.sparkles),
		);
	}
}

console.log(`Generated ${colors.length * states.length} bauble icons.`);