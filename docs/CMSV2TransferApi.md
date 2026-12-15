# CMSV2TransferApi

All URIs are relative to *https://v2.api.caraer.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**attach**](#attach) | **POST** /api/v2/company/{companyUuid}/cms-transfer/attach | Attach a project, link Caraer-HQ/caraer-web, write its v2 environment, and deploy|
|[**buildPolicy**](#buildpolicy) | **GET** /api/v2/company/{companyUuid}/cms-transfer/build-policy | Read the automatic website build policy for this company|
|[**cutover**](#cutover) | **POST** /api/v2/company/{companyUuid}/cms-transfer/cutover | Switch to CMS v2. Pass expectedDeploymentId to reuse the verified production alias without rebuilding.|
|[**retireV1**](#retirev1) | **POST** /api/v2/company/{companyUuid}/cms-transfer/retire-v1 | End rollback support and detach legacy CMS fields. Keeps both projects, records and values.|
|[**rollback**](#rollback) | **POST** /api/v2/company/{companyUuid}/cms-transfer/rollback | Restore v1 routing and the saved Page trait versions|
|[**setBuildPolicy**](#setbuildpolicy) | **PUT** /api/v2/company/{companyUuid}/cms-transfer/build-policy | Set the automatic website build policy for this company|
|[**status**](#status) | **GET** /api/v2/company/{companyUuid}/cms-transfer | Transfer status for one company|

# **attach**
> ShowResponseCompanyDTO attach(requestBody)


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)
let requestBody: { [key: string]: string; }; //

const { status, data } = await apiInstance.attach(
    companyUuid,
    requestBody
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **requestBody** | **{ [key: string]: string; }**|  | |
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseCompanyDTO**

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

# **buildPolicy**
> ShowResponseBuildPolicy buildPolicy()


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)

const { status, data } = await apiInstance.buildPolicy(
    companyUuid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseBuildPolicy**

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

# **cutover**
> ShowResponseCompanyDTO cutover()


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration,
    CutoverRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)
let cutoverRequest: CutoverRequest; // (optional)

const { status, data } = await apiInstance.cutover(
    companyUuid,
    cutoverRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cutoverRequest** | **CutoverRequest**|  | |
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseCompanyDTO**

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

# **retireV1**
> ShowResponseBoolean retireV1(retirementRequest)


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration,
    RetirementRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)
let retirementRequest: RetirementRequest; //

const { status, data } = await apiInstance.retireV1(
    companyUuid,
    retirementRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **retirementRequest** | **RetirementRequest**|  | |
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseBoolean**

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

# **rollback**
> ShowResponseCompanyDTO rollback()


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)

const { status, data } = await apiInstance.rollback(
    companyUuid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseCompanyDTO**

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

# **setBuildPolicy**
> ShowResponseBuildPolicy setBuildPolicy(buildPolicy)


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration,
    BuildPolicy
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)
let buildPolicy: BuildPolicy; //

const { status, data } = await apiInstance.setBuildPolicy(
    companyUuid,
    buildPolicy
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **buildPolicy** | **BuildPolicy**|  | |
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseBuildPolicy**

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

# **status**
> ShowResponseMapStringObject status()


### Example

```typescript
import {
    CMSV2TransferApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new CMSV2TransferApi(configuration);

let companyUuid: string; // (default to undefined)

const { status, data } = await apiInstance.status(
    companyUuid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **companyUuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseMapStringObject**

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

