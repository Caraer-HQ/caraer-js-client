# PaginationResponseWebpageAccessGrantDTO

Response object for paginated data.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **string** | A message detailing the result of the operation. | [optional] [default to undefined]
**data** | [**Array&lt;WebpageAccessGrantDTO&gt;**](WebpageAccessGrantDTO.md) | The data returned in the current page of the pagination. | [optional] [default to undefined]
**total** | **number** | The total number of items available. | [optional] [default to undefined]
**page** | **number** | The current page number (starts from 1). | [optional] [default to undefined]
**perPage** | **number** | The number of items displayed per page. | [optional] [default to undefined]
**lastPage** | **number** | The last page number available for the pagination. | [optional] [default to undefined]
**strictFilterApplied** | **boolean** | True only when the record index validated every supplied filter predicate. Clients requiring strict selection must check this acknowledgement. | [optional] [default to undefined]
**selectionRestricted** | **boolean** | Whether caller record-access filters may exclude otherwise matching records; present on strict record-index queries. It never includes the filter rules. | [optional] [default to undefined]

## Example

```typescript
import { PaginationResponseWebpageAccessGrantDTO } from '@caraer/client';

const instance: PaginationResponseWebpageAccessGrantDTO = {
    message,
    data,
    total,
    page,
    perPage,
    lastPage,
    strictFilterApplied,
    selectionRestricted,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
