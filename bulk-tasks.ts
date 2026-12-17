import { AxiosHeaders } from "axios";
import type { RawAxiosRequestConfig } from "axios";

import type { BulkEditRecordsRequest } from "./api";
import { BaseAPI } from "./base";
import { createRequestFunction, setBearerAuthToObject } from "./common";

const taskPath = "/api/v2/records/bulk-tasks";
const taskMediaType = "application/vnd.caraer.bulk-task+json";

export type BulkTaskState =
  | "QUEUED" | "RUNNING" | "CANCELLING" | "SUCCEEDED"
  | "COMPLETED_WITH_ERRORS" | "FAILED" | "CANCELLED";

export interface BulkTaskReceipt {
  taskId: string;
  status: BulkTaskState;
  statusUrl: string;
}

export interface BulkTaskStatus {
  taskId: string;
  status: BulkTaskState;
  operation: "BULK_EDIT";
  objectName: string;
  counts: { total: number; pending: number; inFlight: number; succeeded: number; failed: number; skipped: number };
  queuedAt: string;
  updatedAt: string;
  startedAt?: string;
  finishedAt?: string;
  resultExpiresAt?: string;
  resultsUrl?: string;
  pollAfterSeconds?: number;
  reason?: string;
}

export interface BulkTaskItem {
  index: number;
  outcome: "SUCCEEDED" | "FAILED" | "SKIPPED";
  uuid?: string;
  clientRef?: string;
  created?: boolean;
  code?: string;
  message?: string;
  errors?: Array<Record<string, unknown>>;
  recordWriteOutcome?: string;
  diagnosticId?: string;
}

export interface BulkTaskPage {
  items: BulkTaskItem[];
  nextCursor?: number;
}

type RequestOptions = Pick<RawAxiosRequestConfig, "headers" | "timeout" | "signal">;

export class BulkTasksApi extends BaseAPI {
  /** Retry this command with the original key and payload after a lost response. */
  public async submitBulkEdit(
    objectName: string,
    body: BulkEditRecordsRequest,
    idempotencyKey: string,
    options: RequestOptions & { ignoreErrors?: boolean } = {},
  ): Promise<BulkTaskReceipt> {
    const path = `/api/v2/records/${encodeURIComponent(objectName)}/bulk?execution=async&ignoreErrors=${options.ignoreErrors ?? false}`;
    const response = await this.request<BulkTaskReceipt>("PUT", path, options, body, idempotencyKey);
    const mediaType = String(response.headers["content-type"] ?? "").split(";")[0].trim().toLowerCase();
    const receipt = response.data?.data;
    if ((response.status !== 200 && response.status !== 201) || mediaType !== taskMediaType
        || typeof receipt?.taskId !== "string" || typeof receipt.statusUrl !== "string") {
      throw new Error("Expected asynchronous bulk task receipt");
    }
    return receipt;
  }

  public async getBulkTask(taskId: string, options: RequestOptions = {}): Promise<BulkTaskStatus> {
    return (await this.request<BulkTaskStatus>("GET", `${taskPath}/${encodeURIComponent(taskId)}`, options)).data.data;
  }

  public async listBulkTaskResults(
    taskId: string, cursor = 0, limit = 50, options: RequestOptions = {},
  ): Promise<BulkTaskPage> {
    const path = `${taskPath}/${encodeURIComponent(taskId)}/results?cursor=${cursor}&limit=${limit}`;
    return (await this.request<BulkTaskPage>("GET", path, options)).data.data;
  }

  public async cancelBulkTask(taskId: string, options: RequestOptions = {}): Promise<BulkTaskReceipt> {
    return (await this.request<BulkTaskReceipt>("POST", `${taskPath}/${encodeURIComponent(taskId)}/cancel`, options)).data.data;
  }

  private async request<T>(
    method: "GET" | "POST" | "PUT", url: string, options: RequestOptions,
    data?: BulkEditRecordsRequest, idempotencyKey?: string,
  ) {
    const auth: Record<string, string> = {};
    await setBearerAuthToObject(auth, this.configuration);
    const base = this.configuration?.baseOptions;
    const headers = AxiosHeaders.concat(auth, base?.headers);
    // Optional request headers may be undefined. Preserve defaults in that case.
    for (const [name, value] of Object.entries(options.headers ?? {})) {
      if (value !== undefined) headers.set(name, value);
    }
    headers.set("Accept", method === "PUT" ? taskMediaType : "application/json", true);
    if (method === "PUT") {
      headers.set("Content-Type", "application/json", true);
      headers.set("Idempotency-Key", idempotencyKey ?? "", true);
    }
    return createRequestFunction(
      { url, options: { ...base, ...options, method, headers, data } },
      this.axios, this.basePath, this.configuration,
    )<{ data: T }>();
  }
}
