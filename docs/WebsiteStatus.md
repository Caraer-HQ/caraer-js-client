# WebsiteStatus


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**production** | [**TargetStatus**](TargetStatus.md) |  | [optional] [default to undefined]
**preview** | [**TargetStatus**](TargetStatus.md) |  | [optional] [default to undefined]
**moduleBuilds** | [**Array&lt;Status&gt;**](Status.md) |  | [optional] [default to undefined]

## Example

```typescript
import { WebsiteStatus } from '@caraer/client';

const instance: WebsiteStatus = {
    production,
    preview,
    moduleBuilds,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
