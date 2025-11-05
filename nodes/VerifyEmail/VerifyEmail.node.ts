import {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeConnectionTypes,
} from 'n8n-workflow';

export class VerifyEmail implements INodeType {
	description: INodeTypeDescription = {
		usableAsTool: true,
		displayName: 'Verify Email',
		name: 'verifyEmail',
		icon: 'file:NASA_logo.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Verify emails using emailable.com',
		defaults: {
			name: 'Verify Email',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'verifyEmailApi',
				required: true,
			},
		],
		//ya hecho en parte programatica
		// requestDefaults: {
		// 	baseURL: 'https://api.emailable.com/v1/verify',
		// 	headers: {
		// 		Accept: 'application/json',
		// 		'Content-Type': 'application/json',
		// 	},
		// },
		// Basic node details will go here
		properties: [
			{
				displayName: 'Email Address',
				name: 'email',
				type: 'string',
				placeholder: 'test@domai.com',
				default: '',
				//ya hecho en parte programatica
				// routing: {
				//     request: {
				//         qs: {
				//             email: '={{$value}}'
				//         }
				//     }
				// }
			},
			// Operations will go here
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: Array<{ json: IDataObject }> = [];

		for (let i = 0; i < items.length; i++) {
			const email = this.getNodeParameter('email', i) as string;
			const credentials = await this.getCredentials('VerifyEmailApi');
			const apiKey = credentials?.apiKey;

			const response = await this.helpers.httpRequest({
				method: 'GET',
				url: 'https://api.emailable.com/v1/verify',
				qs: {
					email,
					api_key: apiKey,
				},
				headers: {
					Accept: 'application/json',
				},
				json: true,
			});

			const results = Array.isArray(response) ? response : [response];

			for (const result of results) {
				returnData.push({
					json: {
						email: result.email,
						deliverable: result.state === 'derivelable',
						score: result.score,
					},
				});
			}
		}
		return [this.helpers.returnJsonArray(returnData)];
	}
}
