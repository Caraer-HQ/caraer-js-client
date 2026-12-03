# BulkRecordTasksApi

All URIs are relative to *https://v2.api.caraer.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**cancelBulkTask**](#cancelbulktask) | **POST** /api/v2/records/bulk-tasks/{taskId}/cancel | Cancel the unclaimed items of a bulk record task|
|[**getBulkTask**](#getbulktask) | **GET** /api/v2/records/bulk-tasks/{taskId} | Get a bulk record task|
|[**listBulkTaskResults**](#listbulktaskresults) | **GET** /api/v2/records/bulk-tasks/{taskId}/results | List the ordered results of a completed bulk record task|

# **cancelBulkTask**
> EnvelopeReceipt cancelBulkTask()


### Example

```typescript
import {
    BulkRecordTasksApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new BulkRecordTasksApi(configuration);

let taskId: string; // (default to undefined)

const { status, data } = await apiInstance.cancelBulkTask(
    taskId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **taskId** | [**string**] |  | defaults to undefined|


### Return type

**EnvelopeReceipt**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Authentication is required or the token is invalid. |  -  |
|**403** | The caller is missing a required role or scope. |  -  |
|**404** | The requested resource was not found. |  -  |
|**500** | An internal server error occurred. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getBulkTask**
> EnvelopeStatus getBulkTask()


### Example

```typescript
import {
    BulkRecordTasksApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new BulkRecordTasksApi(configuration);

let taskId: string; // (default to undefined)

const { status, data } = await apiInstance.getBulkTask(
    taskId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **taskId** | [**string**] |  | defaults to undefined|


### Return type

**EnvelopeStatus**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Authentication is required or the token is invalid. |  -  |
|**403** | The caller is missing a required role or scope. |  -  |
|**404** | The requested resource was not found. |  -  |
|**500** | An internal server error occurred. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listBulkTaskResults**
> EnvelopePage listBulkTaskResults()


### Example

```typescript
import {
    BulkRecordTasksApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new BulkRecordTasksApi(configuration);

let taskId: string; // (default to undefined)
let cursor: number; // (optional) (default to 0)
let limit: number; // (optional) (default to 50)

const { status, data } = await apiInstance.listBulkTaskResults(
    taskId,
    cursor,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **taskId** | [**string**] |  | defaults to undefined|
| **cursor** | [**number**] |  | (optional) defaults to 0|
| **limit** | [**number**] |  | (optional) defaults to 50|


### Return type

**EnvelopePage**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**401** | Authentication is required or the token is invalid. |  -  |
|**403** | The caller is missing a required role or scope. |  -  |
|**404** | The requested resource was not found. |  -  |
|**500** | An internal server error occurred. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

