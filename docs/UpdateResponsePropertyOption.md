# UpdateResponsePropertyOption

Represents the response returned after a successful update operation.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **string** | A message detailing the result of the operation. | [optional] [default to undefined]
**data** | [**PropertyOption**](PropertyOption.md) | The data payload of the response, if any. | [optional] [default to undefined]

## Example

```typescript
import { UpdateResponsePropertyOption } from '@caraer/client';

const instance: UpdateResponsePropertyOption = {
    message,
    data,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
