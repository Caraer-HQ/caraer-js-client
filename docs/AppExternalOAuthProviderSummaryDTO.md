# AppExternalOAuthProviderSummaryDTO

Lightweight external OAuth provider summary (no secrets)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [optional] [default to undefined]
**label** | **string** |  | [optional] [default to undefined]
**logo** | **string** |  | [optional] [default to undefined]
**connectionOwner** | **string** |  | [optional] [default to undefined]
**allowMultipleConnections** | **boolean** | Whether a user can create more than one connection for this provider in an installation | [optional] [default to undefined]

## Example

```typescript
import { AppExternalOAuthProviderSummaryDTO } from '@caraer/client';

const instance: AppExternalOAuthProviderSummaryDTO = {
    name,
    label,
    logo,
    connectionOwner,
    allowMultipleConnections,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
