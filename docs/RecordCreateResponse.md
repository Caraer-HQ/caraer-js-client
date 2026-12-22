# RecordCreateResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **string** | A message detailing the result of the operation. | [optional] [default to undefined]
**data** | **any** | The data payload of the response, if any. | [optional] [default to undefined]
**pageGenerationWarning** | **string** | Automatic page operation failed after record creation. Do not retry record creation. | [optional] [default to undefined]

## Example

```typescript
import { RecordCreateResponse } from '@caraer/client';

const instance: RecordCreateResponse = {
    message,
    data,
    pageGenerationWarning,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
