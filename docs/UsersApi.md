# UsersApi

All URIs are relative to *https://v2.api.caraer.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getUserTeam**](#getuserteam) | **GET** /api/v2/users/{uuid}/team | Get a user\&#39;s team in the current workspace|
|[**setUserTeam**](#setuserteam) | **PUT** /api/v2/users/{uuid}/team | Assign or unassign a user\&#39;s team while preserving individual permissions|

# **getUserTeam**
> ShowResponseAssignment getUserTeam()


### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let uuid: string; // (default to undefined)

const { status, data } = await apiInstance.getUserTeam(
    uuid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **uuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseAssignment**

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

# **setUserTeam**
> ShowResponseAssignment setUserTeam(setUserTeamRequest)


### Example

```typescript
import {
    UsersApi,
    Configuration,
    SetUserTeamRequest
} from '@caraer/client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let uuid: string; // (default to undefined)
let setUserTeamRequest: SetUserTeamRequest; //

const { status, data } = await apiInstance.setUserTeam(
    uuid,
    setUserTeamRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **setUserTeamRequest** | **SetUserTeamRequest**|  | |
| **uuid** | [**string**] |  | defaults to undefined|


### Return type

**ShowResponseAssignment**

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

