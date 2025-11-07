import { ICredentialType, INodeProperties } from "n8n-workflow";

export class WibuApi implements ICredentialType {
  name = "wibuApi";
  displayName = "Wibu API";

  properties: INodeProperties[] = [
    { displayName: "Base URL", name: "baseUrl", type: "string", default: "", placeholder: "https://api.example.com" },
    { displayName: "Authentication Type", name: "authType", type: "options", options: [ { name: "None", value: "none" }, { name: "API Key", value: "apiKey" }, { name: "OAuth2 (scaffold)", value: "oauth2" } ], default: "apiKey" },
    { displayName: "API Key Name", name: "apiKeyName", type: "string", default: "Authorization", displayOptions: { show: { authType: ["apiKey"] } } },
    { displayName: "API Key Value", name: "apiKeyValue", type: "string", default: "", typeOptions: { password: true }, displayOptions: { show: { authType: ["apiKey"] } } },
    { displayName: "API Key Placement", name: "apiKeyPlacement", type: "options", options: [ { name: "Header", value: "header" }, { name: "Query", value: "query" }, { name: "Path", value: "path" } ], default: "header", displayOptions: { show: { authType: ["apiKey"] } } },
    { displayName: "OAuth2 - Access Token (manual)", name: "oauth2", type: "collection", default: {}, placeholder: "OAuth2 tokens", displayOptions: { show: { authType: ["oauth2"] } }, options: [ { displayName: "Access Token", name: "accessToken", type: "string", default: "", typeOptions: { password: true } }, { displayName: "Refresh Token", name: "refreshToken", type: "string", default: "", typeOptions: { password: true } }, { displayName: "Expires At (ms)", name: "expiresAt", type: "number", default: 0 } ] },
    { displayName: "Additional Headers (JSON)", name: "headersJson", type: "json", default: {} },
    { displayName: "Timeout (ms)", name: "timeout", type: "number", default: 60000 },
    { displayName: "Retries", name: "retry", type: "number", default: 1 },
    { displayName: "Follow Redirects", name: "followRedirect", type: "boolean", default: true }
  ];
}
