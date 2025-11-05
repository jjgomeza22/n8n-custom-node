import {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class VerifyEmailApi implements ICredentialType {
	test?: ICredentialTestRequest | undefined;
	name = 'verifyEmailApi';
	displayName = 'Verify Email API';
	icon: Icon = 'file:NASA_logo.svg';
	// Uses the link to this tutorial as an example
	// Replace with your own docs links when building your own nodes
	documentationUrl = 'https://docs.n8n.io/integrations/creating-nodes/build/declarative-style-node/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
            typeOptions: {password: true},
			type: 'string',
			default: '',
		},
	];
	authenticate: IAuthenticateGeneric ={
		type: 'generic',
		properties: {
			qs: {
				'api_key': '={{$credentials.apiKey}}'
			}
		},
	};
}