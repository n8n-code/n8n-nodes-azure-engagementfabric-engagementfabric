import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureEngagementfabricEngagementfabric implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Engagementfabric Engagementfabric',
                name: 'N8nDevAzureEngagementfabricEngagementfabric',
                icon: { light: 'file:./azure-engagementfabric-engagementfabric.png', dark: 'file:./azure-engagementfabric-engagementfabric.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Microsoft Customer Engagement Fabric',
                defaults: { name: 'Azure Engagementfabric Engagementfabric' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureEngagementfabricEngagementfabricApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
