import { INodeType, INodeTypeDescription, IExecuteFunctions } from "n8n-workflow";

export class DarmasabaApi implements INodeType {
  description: INodeTypeDescription = {
    displayName: "wibu - Darmasaba",
    name: "Darmasaba",
    icon: "file:../../../icon.svg",
    group: ["transform"],
    version: 1,
    description: "Auto-generated node (stable generator)",
    defaults: { name: "wibu - Darmasaba" },
    inputs: ["main"],
    outputs: ["main"],
    credentials: [{ name: "wibuApi", required: true }],
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        options: [
          {
        name: "repos",
        value: "getApiDarmasabaRepos"
      },{
        name: "ls",
        value: "getApiDarmasabaLs"
      },{
        name: "ls",
        value: "getApiDarmasabaLsByDir"
      },{
        name: "file",
        value: "getApiDarmasabaFileByDirByFile_name"
      },{
        name: "list-pengetahuan-umum",
        value: "getApiDarmasabaList-pengetahuan-umum"
      },{
        name: "pengetahuan-umum",
        value: "getApiDarmasabaPengetahuan-umumByFile_name"
      },{
        name: "buat-pengaduan atau pelaporan",
        value: "postApiDarmasabaBuat-pengaduan"
      },{
        name: "lihat status pengaduan",
        value: "postApiDarmasabaStatus-pengaduan"
      }
        ],
        default: "getApiDarmasabaRepos"
      },
      {
        displayName: "Parameters (path / query / header)",
        name: "params",
        type: "collection",
        placeholder: "Add Parameter",
        default: {},
        options: [
          {
        displayName: "Path - dir *",
        name: "path_dir",
        type: "string",
        default: ""
      },{
        displayName: "Path - file_name *",
        name: "path_file_name",
        type: "string",
        default: ""
      }
        ]
      },
      { displayName: "Query (quick)", name: "query", type: "collection", placeholder: "Add Query", default: {}, options: [] },
      { displayName: "Headers (quick)", name: "headers", type: "collection", placeholder: "Add Header", default: {}, options: [] },
      { displayName: "Body", name: "body", type: "collection", placeholder: "Add Body", default: {}, options: [ { displayName: "JSON Body", name: "bodyJson", type: "json", default: {} }, { displayName: "Raw String", name: "rawString", type: "string", default: "" } ] },
      { displayName: "Body Type", name: "bodyType", type: "options", options: [ { name: "None", value: "none" }, { name: "JSON", value: "json" }, { name: "Form URL Encoded", value: "formurl" }, { name: "FormData (multipart)", value: "formdata" } ], default: "none" },
      { displayName: "Advanced", name: "advanced", type: "collection", default: {}, placeholder: "Advanced", options: [ { displayName: "Timeout (ms)", name: "timeout", type: "number", default: 60000 }, { displayName: "Retries", name: "retry", type: "number", default: 1 }, { displayName: "Follow Redirect", name: "followRedirect", type: "boolean", default: true } ] }
    ]
  };

  async execute(this: IExecuteFunctions) {
    const returnData: any[] = [];
    const items = this.getInputData();
    const creds = await this.getCredentials("wibuApi") as any;

    for (let i = 0; i < items.length; i++) {
      const operation = this.getNodeParameter("operation", i) as string;
      const paramsCollection = (this.getNodeParameter("params", i, {}) as any) || {};
      const queryCollection = (this.getNodeParameter("query", i, {}) as any) || {};
      const headerCollection = (this.getNodeParameter("headers", i, {}) as any) || {};
      const bodyCollection = (this.getNodeParameter("body", i, {}) as any) || {};

      switch (operation) {
        case "getApiDarmasabaRepos": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/repos`;
  const pathParamsValues: Record<string, any> = {};
  
  

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "getApiDarmasabaLs": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/ls`;
  const pathParamsValues: Record<string, any> = {};
  
  

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "getApiDarmasabaLsByDir": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/ls/{dir}`;
  const pathParamsValues: Record<string, any> = {};
  pathParamsValues["dir"] = paramsCollection["path_dir"] ?? undefined;
  endpoint = endpoint.replace(new RegExp('\\{dir\\}','g'), encodeURIComponent(String(pathParamsValues["dir"] ?? "")));

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "getApiDarmasabaFileByDirByFile_name": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/file/{dir}/{file_name}`;
  const pathParamsValues: Record<string, any> = {};
  pathParamsValues["dir"] = paramsCollection["path_dir"] ?? undefined;
  pathParamsValues["file_name"] = paramsCollection["path_file_name"] ?? undefined;
  endpoint = endpoint.replace(new RegExp('\\{dir\\}','g'), encodeURIComponent(String(pathParamsValues["dir"] ?? "")));
  endpoint = endpoint.replace(new RegExp('\\{file_name\\}','g'), encodeURIComponent(String(pathParamsValues["file_name"] ?? "")));

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "getApiDarmasabaList-pengetahuan-umum": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/list-pengetahuan-umum`;
  const pathParamsValues: Record<string, any> = {};
  
  

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "getApiDarmasabaPengetahuan-umumByFile_name": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/pengetahuan-umum/{file_name}`;
  const pathParamsValues: Record<string, any> = {};
  pathParamsValues["file_name"] = paramsCollection["path_file_name"] ?? undefined;
  endpoint = endpoint.replace(new RegExp('\\{file_name\\}','g'), encodeURIComponent(String(pathParamsValues["file_name"] ?? "")));

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "null";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "GET";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "postApiDarmasabaBuat-pengaduan": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/buat-pengaduan`;
  const pathParamsValues: Record<string, any> = {};
  
  

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "formdata";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "POST";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}

case "postApiDarmasabaStatus-pengaduan": {
  // build endpoint template and replace path params
  let endpoint = `/api/darmasaba/status-pengaduan`;
  const pathParamsValues: Record<string, any> = {};
  
  

  // build query string
  const urlSearch = new URLSearchParams();
  for (const k of Object.keys(queryCollection || {})) {
    const v = queryCollection[k];
    if (v !== undefined && v !== null && v !== "") urlSearch.append(k, String(v));
  }

  // apiKey placement
  if (creds && creds.authType === "apiKey" && creds.apiKeyValue) {
    const placement = creds.apiKeyPlacement ?? "header";
    if (placement === "header") {
      headerCollection[creds.apiKeyName ?? "Authorization"] = creds.apiKeyValue;
    } else if (placement === "query") {
      urlSearch.append(creds.apiKeyName ?? "api_key", creds.apiKeyValue);
    } else if (placement === "path") {
      endpoint = endpoint.replace(new RegExp('\\{'+(creds.apiKeyName ?? 'api_key')+'\\}','g'), encodeURIComponent(creds.apiKeyValue));
    }
  }

  let url = (creds.baseUrl || "").replace(/\/$/, "") + endpoint;
  const qs = urlSearch.toString();
  if (qs) url += (url.includes('?') ? '&' : '?') + qs;

  // build headers
  const headers: Record<string, string> = {};
  for (const hk of Object.keys(headerCollection || {})) {
    const hv = headerCollection[hk];
    if (hv !== undefined && hv !== null) headers[hk] = String(hv);
  }
  if (creds && creds.headersJson) {
    try { Object.assign(headers, creds.headersJson); } catch (e) {}
  }
  if (creds && creds.authType === 'oauth2' && creds.oauth2 && creds.oauth2.accessToken) {
    headers['Authorization'] = `Bearer ${creds.oauth2.accessToken}`;
  }

  // build body according to requestBodyType
  let bodyToSend: any = undefined;
  const requestBodyType: string = "formdata";
  if (requestBodyType === "formdata") {
    const FD: any = (globalThis as any).FormData ?? null;
    if (!FD) throw new Error("FormData not available in runtime. Use Node18+ or add polyfill.");
    const fd = new FD();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      fd.append(k, v);
    }
    bodyToSend = fd;
  } else if (requestBodyType === "formurl") {
    const urlp = new URLSearchParams();
    for (const k of Object.keys(bodyCollection || {})) {
      const v = bodyCollection[k];
      if (v === undefined || v === null) continue;
      urlp.append(k, String(v));
    }
    bodyToSend = urlp.toString();
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (requestBodyType === "json") {
    try { bodyToSend = JSON.stringify(bodyCollection.bodyJson ?? bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; } catch (e) { bodyToSend = JSON.stringify(bodyCollection ?? {}); headers['Content-Type'] = 'application/json'; }
  } else if (bodyCollection && typeof bodyCollection.rawString === 'string' && bodyCollection.rawString.length) {
    bodyToSend = bodyCollection.rawString;
    headers['Content-Type'] = headers['Content-Type'] ?? 'text/plain';
  }

  const method = "POST";
  const init: any = { method, headers };
  if (bodyToSend !== undefined) init.body = bodyToSend;

  const GLOBAL_TIMEOUT = Number(creds && creds.timeout ? creds.timeout : 60000);
  const GLOBAL_RETRY = Number(creds && creds.retry ? creds.retry : 1);
  const GLOBAL_FOLLOW = creds && creds.followRedirect !== false;

  const fetchWithTimeout = async (input: string, initOpt: any) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), GLOBAL_TIMEOUT);
    try {
      const r = await fetch(input, { ...initOpt, redirect: GLOBAL_FOLLOW ? 'follow' : 'manual', signal: controller.signal });
      clearTimeout(id);
      return r;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  };

  let resp: Response | null = null;
  for (let attempt = 0; attempt < GLOBAL_RETRY; attempt++) {
    try { resp = await fetchWithTimeout(url, init); break; } catch (e) { if (attempt + 1 >= GLOBAL_RETRY) throw e; await new Promise(r=>setTimeout(r, 300 * (attempt+1))); }
  }
  if (!resp) throw new Error('No response from fetch.');

  const contentType = resp.headers.get('content-type') || '';
  let parsed: any = null;
  try {
    if (contentType.includes('application/json')) parsed = await resp.json();
    else if (contentType.startsWith('text/') || contentType === '') parsed = await resp.text();
    else { const ab = await resp.arrayBuffer(); parsed = { binary: Buffer.from(new Uint8Array(ab)).toString('base64'), mime: contentType }; }
  } catch (e) { parsed = await resp.text().catch(()=>null); }

  if (!resp.ok) {
    const m = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    const err: any = new Error(`HTTP ${resp.status}: ${m}`);
    err.statusCode = resp.status; err.response = parsed; throw err;
  }

  returnData.push(parsed);

  break;
}
        default:
          throw new Error("Operation not implemented: " + operation);
      }
    }

    return [returnData];
  }
}
