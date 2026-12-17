# Descriptor


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ref** | **string** |  | [optional] [default to undefined]
**version** | **string** |  | [optional] [default to undefined]
**runtimeVersion** | **number** |  | [optional] [default to undefined]
**digest** | **string** |  | [optional] [default to undefined]
**entry** | [**Download**](Download.md) |  | [optional] [default to undefined]
**styles** | [**Array&lt;Download&gt;**](Download.md) |  | [optional] [default to undefined]
**definition** | **{ [key: string]: any | null; }** |  | [optional] [default to undefined]

## Example

```typescript
import { Descriptor } from '@caraer/client';

const instance: Descriptor = {
    ref,
    version,
    runtimeVersion,
    digest,
    entry,
    styles,
    definition,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
