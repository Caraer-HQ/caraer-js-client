# AppBarsApi

All URIs are relative to *https://v2.api.caraer.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**capabilities1**](#capabilities1) | **POST** /api/v2/app-bars/{appBarUuid}/capabilities | Discover an installed app action capability|
|[**invoke**](#invoke) | **POST** /api/v2/app-bars/{appBarUuid}/invoke | Invoke a supported installed app action|
|[**listAppBars**](#listappbars) | **GET** /api/v2/app-bars | List installed app bars for a location|
|[**triggerAppBar**](#triggerappbar) | **POST** /api/v2/app-bars/{appBarUuid}/trigger | Trigger an action-based app bar|

# **capabilities1**
> SuccessResponseObject capabilities1(appActionRequest)

Checks current installation, visibility, caller scopes and record access before invoking the app-owned capability function.

### Example

```typescript
import {
    AppBarsApi,
    Configuration,
    AppActionRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new AppBarsApi(configuration);

let appBarUuid: string; // (default to undefined)
let appActionRequest: AppActionRequest; //

const { status, data } = await apiInstance.capabilities1(
    appBarUuid,
    appActionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **appActionRequest** | **AppActionRequest**|  | |
| **appBarUuid** | [**string**] |  | defaults to undefined|


### Return type

**SuccessResponseObject**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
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

# **invoke**
> SuccessResponseObject invoke(appActionRequest)

Rechecks capabilities and caller permissions. requestId must be a stable UUID retained across retries; the app deduplicates external effects.

### Example

```typescript
import {
    AppBarsApi,
    Configuration,
    AppActionRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new AppBarsApi(configuration);

let appBarUuid: string; // (default to undefined)
let appActionRequest: AppActionRequest; //

const { status, data } = await apiInstance.invoke(
    appBarUuid,
    appActionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **appActionRequest** | **AppActionRequest**|  | |
| **appBarUuid** | [**string**] |  | defaults to undefined|


### Return type

**SuccessResponseObject**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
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

# **listAppBars**
> ShowResponseListInstalledAppBarDTO listAppBars()

Returns all app bars from installed apps for the authenticated user\'s company at the given location.

### Example

```typescript
import {
    AppBarsApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new AppBarsApi(configuration);

let location: 'RECORD_PREVIEW' | 'RECORD_DETAIL_PREVIEW' | 'RECORD_OVERVIEW' | 'RECORD_BULK_ACTIONS' | 'RECORD_DETAIL' | 'TOOL_BAR' | 'TRAIT_BAR' | 'RECORD_TRAIT'; //App bar location (default to undefined)
let object: string; //Object name in context (optional) (default to undefined)
let recordUuid: string; //Record UUID in context (optional) (default to undefined)
let viewId: string; //View ID in context (optional) (default to undefined)
let trait: string; //Trait name in context (optional) (default to undefined)
let suite: string; //Suite selected in the UI. A tool bar is included when this suite is saved on the bar. (optional) (default to undefined)
let navigationPlacement: 'SUITE' | 'SETTINGS'; //TOOL_BAR placement. Omitted means legacy SUITE; SETTINGS is suite-independent. (optional) (default to undefined)

const { status, data } = await apiInstance.listAppBars(
    location,
    object,
    recordUuid,
    viewId,
    trait,
    suite,
    navigationPlacement
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **location** | [**&#39;RECORD_PREVIEW&#39; | &#39;RECORD_DETAIL_PREVIEW&#39; | &#39;RECORD_OVERVIEW&#39; | &#39;RECORD_BULK_ACTIONS&#39; | &#39;RECORD_DETAIL&#39; | &#39;TOOL_BAR&#39; | &#39;TRAIT_BAR&#39; | &#39;RECORD_TRAIT&#39;**]**Array<&#39;RECORD_PREVIEW&#39; &#124; &#39;RECORD_DETAIL_PREVIEW&#39; &#124; &#39;RECORD_OVERVIEW&#39; | &#39;RECORD_BULK_ACTIONS&#39; &#124; &#39;RECORD_DETAIL&#39; &#124; &#39;TOOL_BAR&#39; &#124; &#39;TRAIT_BAR&#39; &#124; &#39;RECORD_TRAIT&#39;>** | App bar location | defaults to undefined|
| **object** | [**string**] | Object name in context | (optional) defaults to undefined|
| **recordUuid** | [**string**] | Record UUID in context | (optional) defaults to undefined|
| **viewId** | [**string**] | View ID in context | (optional) defaults to undefined|
| **trait** | [**string**] | Trait name in context | (optional) defaults to undefined|
| **suite** | [**string**] | Suite selected in the UI. A tool bar is included when this suite is saved on the bar. | (optional) defaults to undefined|
| **navigationPlacement** | [**&#39;SUITE&#39; | &#39;SETTINGS&#39;**]**Array<&#39;SUITE&#39; &#124; &#39;SETTINGS&#39;>** | TOOL_BAR placement. Omitted means legacy SUITE; SETTINGS is suite-independent. | (optional) defaults to undefined|


### Return type

**ShowResponseListInstalledAppBarDTO**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | App bars retrieved |  -  |
|**400** | Invalid request |  -  |
|**401** | Authentication is required or the token is invalid. |  -  |
|**403** | The caller is missing a required role or scope. |  -  |
|**404** | The requested resource was not found. |  -  |
|**500** | An internal server error occurred. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **triggerAppBar**
> SuccessResponseString triggerAppBar()

Fires the app bar webhook with optional settings values and record/view context.

### Example

```typescript
import {
    AppBarsApi,
    Configuration,
    AppBarTriggerRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new AppBarsApi(configuration);

let appBarUuid: string; //UUID of the app bar to trigger (default to undefined)
let appBarTriggerRequest: AppBarTriggerRequest; // (optional)

const { status, data } = await apiInstance.triggerAppBar(
    appBarUuid,
    appBarTriggerRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **appBarTriggerRequest** | **AppBarTriggerRequest**|  | |
| **appBarUuid** | [**string**] | UUID of the app bar to trigger | defaults to undefined|


### Return type

**SuccessResponseString**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Trigger accepted |  -  |
|**400** | Invalid request |  -  |
|**404** | App bar not found |  -  |
|**401** | Authentication is required or the token is invalid. |  -  |
|**403** | The caller is missing a required role or scope. |  -  |
|**500** | An internal server error occurred. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

