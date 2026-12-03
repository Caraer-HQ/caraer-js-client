# Status


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**site** | **string** |  | [optional] [default to undefined]
**environment** | **string** |  | [optional] [default to undefined]
**appUuid** | **string** |  | [optional] [default to undefined]
**packageName** | **string** |  | [optional] [default to undefined]
**packageVersion** | **string** |  | [optional] [default to undefined]
**buildId** | **string** |  | [optional] [default to undefined]
**status** | **string** |  | [optional] [default to undefined]
**failure** | [**BuildFailure**](BuildFailure.md) |  | [optional] [default to undefined]

## Example

```typescript
import { Status } from '@caraer/client';

const instance: Status = {
    site,
    environment,
    appUuid,
    packageName,
    packageVersion,
    buildId,
    status,
    failure,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
