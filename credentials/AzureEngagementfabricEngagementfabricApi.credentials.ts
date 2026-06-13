import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureEngagementfabricEngagementfabricApi implements ICredentialType {
        name = 'N8nDevAzureEngagementfabricEngagementfabricApi';

        displayName = 'Azure Engagementfabric Engagementfabric API';

        icon: Icon = { light: 'file:../nodes/AzureEngagementfabricEngagementfabric/azure-engagementfabric-engagementfabric.png', dark: 'file:../nodes/AzureEngagementfabricEngagementfabric/azure-engagementfabric-engagementfabric.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Engagementfabric Engagementfabric API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
