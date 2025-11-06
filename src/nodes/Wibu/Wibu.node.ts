import { IExecuteFunctions } from 'n8n-workflow';
import type { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class Wibu implements INodeType {

	description: INodeTypeDescription = {
		displayName: 'Wibu',
		name: 'wibu',
		icon: 'file:logo.svg',
		group: ['transform'],
		version: 1,
		description: 'Node wibu custom',
		defaults: {
			name: 'Wibu',
		},
		inputs: ['main'],
		outputs: ['main'],
		properties: [
			{
				displayName: 'Text',
				name: 'text',
				type: 'string',
				default: '',
				required: true,
			},
		],
	};

	async execute(this: IExecuteFunctions) {
		const returnData = [];

		const items = this.getInputData();

		for (let i = 0; i < items.length; i++) {
			const text = this.getNodeParameter('text', i) as string;

			returnData.push({
				json: {
					hasil: `Halo wibu: ${text}`,
				},
			});
		}

		return [returnData];
	}
}
