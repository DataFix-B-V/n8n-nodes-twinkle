import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import { colors, timeIntervals } from './functions';

export class Twinkle implements INodeType {
	// eslint-disable-next-line @n8n/community-nodes/resource-operation-pattern -- Twinkle is a decorative node without conventional operations.
	description: INodeTypeDescription = {
		displayName: 'Twinkle',
		name: 'twinkle',
		icon: `={{
			($parameter["decorationType"] || "bauble") === "bauble"
				? "file:images/baubles/bauble." + ($parameter["color"] || "red") + "." + ($parameter["baubleState"] || "on") + ".svg"
			: $parameter["decorationType"] === "light"
				? ($parameter["lightState"] === "on" || $parameter["lightState"] === "off")
					? "file:images/lights/light." + ($parameter["color"] || "red") + "." + $parameter["lightState"] + ".svg"
					: "file:images/lights/light." + ($parameter["color"] || "red") + "." + ($parameter["interval"] || 1000) + ".svg"
			: $parameter["decorationType"] === "candle"
				? $parameter["candleState"] === "off"
					? "file:images/candle/candle.off.svg"
					: "file:images/candle/candle." + ($parameter["interval"] || 1000) + ".svg"
			: $parameter["decorationType"] === "treeTopper"
				? ($parameter["treeTopperType"] === "datafix" || $parameter["treeTopperType"] === "datafix.wink")
					? "file:images/toppers/" + $parameter["treeTopperType"] + ".svg"
					: "file:images/toppers/" + ($parameter["treeTopperType"] || "n8n") + "." + ($parameter["treeTopperState"] || "on") + ".svg"
			: $parameter["decorationType"] === "treePart"
				? "file:images/tree/" + ($parameter["treePartType"] || "branchCenter") + ".svg"
			: $parameter["decorationType"] === "ornament"
				? "file:images/ornaments/" + ($parameter["ornamentType"] || "candyCane") + ".svg"
			: "file:twinkle.svg"
		}}`,
		group: ['input'],
		usableAsTool: true,
		version: [1],
		subtitle: '',
		description: 'Bring festive cheer to your workflows with customizable Christmas decorations, colorful baubles, animated lights, and tree toppers.',
		defaults: {
			name: ' ',
		},
		inputs: `={{ $parameter["enableInput"] ? ["main"] : [] }}`,
		outputs: `={{ $parameter["enableOutput"] ? ["main"] : [] }}`,
		properties: [
			{
				displayName: 'Dropdown expressions only support values defined within this node. For example a custom interval is not supported.',
				name: 'expressionNotice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Decoration Type',
				name: 'decorationType',
				type: 'options',
				noDataExpression: true,
				default: 'bauble',
				options: [
					{ name: 'Candle', value: 'candle' },
					{ name: 'Christmas Bauble', value: 'bauble' },
					{ name: 'Christmas Light', value: 'light' },
					{ name: 'Ornament', value: 'ornament' },
					{ name: 'Tree Part', value: 'treePart' },
					{ name: 'Tree Topper', value: 'treeTopper' },
				],
			},
			{
				displayName: 'Ornament Type',
				name: 'ornamentType',
				type: 'options',
				noDataExpression: true,
				default: 'candyCane',
				options: [
					{ name: 'Candy Cane', value: 'candyCane' },
					{ name: 'Christmas Stocking', value: 'stocking' },
					{ name: 'Gift', value: 'gift' },
					{ name: 'Gingerbread Man', value: 'gingerbread' },
					{ name: 'Golden Bell', value: 'bell' },
					{ name: 'Snowflake', value: 'snowflake' },
				],
				displayOptions: {
					show: {
						decorationType: ['ornament'],
					},
				},
			},
			{
				displayName: 'Color',
				name: 'color',
				type: 'options',
				default: 'red',
				options: colors.map(({ name, value }) => ({ name, value })),
				displayOptions: {
					show: {
						decorationType: ['bauble', 'light'],
					},
				},
			},
			{
				displayName: 'State',
				name: 'baubleState',
				type: 'options',
				default: 'on',
				options: [
					{ name: 'On', value: 'on' },
					{ name: 'Off', value: 'off' },
					{ name: 'Animated', value: 'animated' },
				],
				displayOptions: {
					show: {
						decorationType: ['bauble'],
					},
				},
			},
			{
				displayName: 'State',
				name: 'lightState',
				type: 'options',
				default: 'on',
				options: [
					{ name: 'On', value: 'on' },
					{ name: 'Off', value: 'off' },
					{ name: 'Animated', value: 'animated' },
				],
				displayOptions: {
					show: {
						decorationType: ['light'],
					},
				},
			},
			{
				displayName: 'State',
				name: 'candleState',
				type: 'options',
				default: 'on',
				options: [
					{ name: 'On', value: 'on' },
					{ name: 'Off', value: 'off' },
				],
				displayOptions: {
					show: {
						decorationType: ['candle'],
					},
				},
			},
			{
				displayName: 'Interval',
				name: 'interval',
				type: 'options',
				default: 1000,
				options: timeIntervals,
				displayOptions: {
					show: {
						decorationType: ['light'],
						lightState: ['animated'],
					},
				},
			},
			{
				displayName: 'Interval',
				name: 'interval',
				type: 'options',
				default: 1000,
				options: timeIntervals,
				displayOptions: {
					show: {
						decorationType: ['candle'],
						candleState: ['on'],
					},
				},
			},
			{
				displayName: 'Tree Topper Type',
				name: 'treeTopperType',
				type: 'options',
				default: 'n8n',
				options: [
					{ name: 'Christmas Star', value: 'star' },
					{ name: 'DataFix', value: 'datafix' },
					{ name: 'DataFix (Winking)', value: 'datafix.wink' },
					// eslint-disable-next-line n8n-nodes-base/node-param-display-name-miscased -- Preserve the official n8n brand name.
					{ name: 'n8n', value: 'n8n' },
					// eslint-disable-next-line n8n-nodes-base/node-param-display-name-miscased -- Preserve the official n8n brand name.
					{ name: 'n8n (Old Logo)', value: 'n8n.old' },
				],
				displayOptions: {
					show: {
						decorationType: ['treeTopper'],
					},
				},
			},
			{
				displayName: 'State',
				name: 'treeTopperState',
				type: 'options',
				default: 'on',
				options: [
					{ name: 'On', value: 'on' },
					{ name: 'Off', value: 'off' },
					{ name: 'Animated', value: 'animated' },
				],
				displayOptions: {
					show: {
						decorationType: ['treeTopper'],
						treeTopperType: ['star', 'n8n', 'n8n.old'],
					},
				},
			},
			{
				displayName: 'Tree Part Type',
				name: 'treePartType',
				type: 'options',
				default: 'branchCenter',
				options: [
					{ name: 'Center Branch', value: 'branchCenter' },
					{ name: 'Left Branch', value: 'branchLeft' },
					{ name: 'Right Branch', value: 'branchRight' },
					{ name: 'Tree Tip', value: 'tip' },
					{ name: 'Trunk', value: 'trunk' },
				],
				displayOptions: {
					show: {
						decorationType: ['treePart'],
					},
				},
			},
			{
				displayName: 'Enable Input',
				name: 'enableInput',
				type: 'boolean',
				noDataExpression: true,
				default: false,
			},
			{
				displayName: 'Enable Output',
				name: 'enableOutput',
				type: 'boolean',
				noDataExpression: true,
				default: false,
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const enableInput = this.getNodeParameter('enableInput', 0, false) as boolean;
		const enableOutput = this.getNodeParameter('enableOutput', 0, false) as boolean;

		if (!enableOutput) return [];
		if (!enableInput) return [[]];

		return [this.getInputData()];
	}
}
