# Release


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**commit** | **string** |  | [optional] [default to undefined]
**version** | **string** |  | [optional] [default to undefined]
**notes** | **string** |  | [optional] [default to undefined]
**target** | **string** |  | [optional] [default to undefined]
**deploy** | **boolean** |  | [optional] [default to undefined]
**prune** | **boolean** |  | [optional] [default to undefined]
**publishToAll** | **boolean** |  | [optional] [default to undefined]
**retireModules** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**waitForRuntime** | **boolean** |  | [optional] [default to undefined]
**dryRun** | **boolean** |  | [optional] [default to undefined]
**expectedCatalog** | **string** |  | [optional] [default to undefined]
**expectedGeneration** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { Release } from '@caraer/client';

const instance: Release = {
    commit,
    version,
    notes,
    target,
    deploy,
    prune,
    publishToAll,
    retireModules,
    waitForRuntime,
    dryRun,
    expectedCatalog,
    expectedGeneration,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
