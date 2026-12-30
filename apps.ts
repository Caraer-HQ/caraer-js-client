/**
 * Hand-written serverless / installation payload helpers for Caraer apps.
 *
 * Preserved across OpenAPI regeneration (see `.openapi-generator-ignore` and
 * `scripts/client-overlays/` in the Caraer backend). Prefer these over
 * per-app `caraer apps typegen` output.
 */

/** Installation settings field as delivered in lifecycle / webhook bodies. */
export interface SettingFieldValue {
  name: string;
  label?: string;
  type?: string;
  value?: unknown;
  defaultValue?: unknown;
  hasValue?: boolean;
}

/** Approximate lifecycle hook body (install / update / uninstall / rotate). */
export interface LifecyclePayload {
  event?: "Installed" | "Updated" | "Uninstalled" | "Rotated" | string;
  timestamp?: number;
  appUuid?: string;
  appName?: string;
  appLabel?: string;
  privateApp?: boolean;
  authMethod?: "OAUTH2" | "API_KEY" | string;
  userUuid?: string;
  companyUuid?: string;
  installationToken?: string;
  caraerApiBase?: string;
  oauthConnected?: boolean;
  settingsSchema?: SettingFieldValue[];
  scopes?: string[];
  settingsChanged?: boolean;
  scopesChanged?: boolean;
  filtersChanged?: boolean;
  [key: string]: unknown;
}

/** Record / domain webhook body (USER_FRIENDLY shape varies by topic). */
export interface WebhookPayload {
  topic?: string;
  event?: string;
  timestamp?: number;
  appUuid?: string;
  companyUuid?: string;
  installationToken?: string;
  caraerApiBase?: string;
  record?: Record<string, unknown>;
  objectName?: string;
  settingsSchema?: SettingFieldValue[];
  [key: string]: unknown;
}

/** Cron / schedule invocation body. */
export interface SchedulePayload {
  scheduleName?: string;
  name?: string;
  appUuid?: string;
  companyUuid?: string;
  installationToken?: string;
  caraerApiBase?: string;
  scheduledAt?: string | number;
  settingsSchema?: SettingFieldValue[];
  [key: string]: unknown;
}

/** Inbound HTTP route body (provider-specific; wrapped by the platform). */
export interface InboundPayload {
  appUuid?: string;
  companyUuid?: string;
  installationToken?: string;
  caraerApiBase?: string;
  routeName?: string;
  body?: unknown;
  headers?: Record<string, string>;
  [key: string]: unknown;
}

/** Async installation job payload (function receives this as req.body). */
export interface JobPayload {
  jobId?: string;
  functionName?: string;
  appUuid?: string;
  companyUuid?: string;
  installationToken?: string;
  caraerApiBase?: string;
  [key: string]: unknown;
}

/** Installation state document (arbitrary JSON map). */
export type InstallationState = Record<string, unknown>;

/** Installation secrets map (values are strings when readable). */
export type InstallationSecrets = Record<string, string>;

/** POST /installation/jobs request body. */
export interface EnqueueJobRequest {
  functionName: string;
  payload?: Record<string, unknown>;
  delaySeconds?: number;
}

/** Installation job status document. */
export interface InstallationJob {
  jobId: string;
  status: "QUEUED" | "RUNNING" | "SUCCEEDED" | "FAILED" | string;
  functionName?: string;
  payload?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  createdAt?: string | number;
  updatedAt?: string | number;
  [key: string]: unknown;
}

/** Wrapper returned by many Caraer API endpoints. */
export interface ApiSuccess<T = unknown> {
  message?: string;
  data?: T;
}


/** Scoped request adapter for an installation. Only a missing resource resolves to null. */
export type InstallationPreviewRequest = (
  path: string, payload?: Record<string, unknown>,
) => Promise<Record<string, unknown> | null>;

export interface DefaultModulePreview {
  objectUuid: string;
  module: string;
  fields: Record<string, unknown>;
}

/** Use an installation's authenticated API. Preserve saved and intentionally empty previews. */
export async function bindDefaultDetailPreview(
  request: InstallationPreviewRequest, binding: DefaultModulePreview,
): Promise<"preserved" | "installed"> {
  if (!/^[a-zA-Z0-9_-]{1,160}$/.test(binding.objectUuid) ||
      !/^[a-zA-Z][a-zA-Z0-9_]{0,127}\/[a-zA-Z][a-zA-Z0-9_]{0,127}$/.test(binding.module))
    throw new Error("Invalid preview target");
  const path = "objects/" + encodeURIComponent(binding.objectUuid) + "/previews/detail";
  const current = await request(path);
  if (current && (current.uuid || current.renderer || current.cmsModule ||
      (current.grid != null && (!Array.isArray(current.grid) || current.grid.length))))
    return "preserved";
  const result = await request(path, {
    name: "detail", label: "Detail", previewType: "detail", renderer: "cms-v2", grid: [],
    cmsModule: { module: binding.module, fields: binding.fields },
  });
  if (!result) throw new Error("Could not install preview");
  return "installed";
}

/** Restrict normal record properties using a personal connection execution. */
export interface ConnectionPropertyPolicy {
  record: string;
  fields: string[];
  writable: boolean;
  version: string;
  reason?: string;
  route?: string;
  action?: "range" | "open";
  label?: string;
  choices?: string[];
  start?: number;
  end?: number;
  url?: string;
}

export interface ConnectionPropertyRequest {
  id: string;
  record: string;
  version: string;
  route?: string;
  start: number;
  end: number;
  choice: string;
  message: string;
}

export function connectionPropertyPolicies(
  post: (path: string, payload: Record<string, unknown>) =>
    Promise<{ count?: number; request?: ConnectionPropertyRequest }>,
  object: string,
) {
  const sync = (payload: Record<string, unknown>) =>
    post("property-policies/sync", { object, claim: false, ...payload });
  return {
    publish: (policies: ConnectionPropertyPolicy[]) => sync({ policies }),
    claim: async () => (await sync({ claim: true })).request,
    acknowledge: (ack: string, result: "done" | "failed" | "uncertain") =>
      sync({ ack, result }),
  };
}
