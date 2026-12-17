# DashboardRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**module** | **string** |  | [optional] [default to undefined]
**object** | **string** |  | [optional] [default to undefined]
**property** | **string** |  | [optional] [default to undefined]
**filter** | [**Filter**](Filter.md) |  | [optional] [default to undefined]
**query** | **string** |  | [optional] [default to undefined]
**viewData** | **{ [key: string]: any | null; }** |  | [optional] [default to undefined]
**viewId** | **string** |  | [optional] [default to undefined]
**recordUuid** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { DashboardRequest } from '@caraer/client';

const instance: DashboardRequest = {
    module,
    object,
    property,
    filter,
    query,
    viewData,
    viewId,
    recordUuid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
