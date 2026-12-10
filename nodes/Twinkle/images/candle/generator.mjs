import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { timeIntervals } from '../../functions.ts';

const directory = dirname(fileURLToPath(import.meta.url));

const template = readFileSync(
	join(directory, 'candle.template.svg'),
	'utf8',
);

for (const { value: interval } of timeIntervals) {
	writeFileSync(
		join(directory, `candle.${interval}.svg`),
		template.replaceAll('{{DURATION}}', String(interval)),
	);
}

console.log(`Generated ${timeIntervals.length} candle icons.`);