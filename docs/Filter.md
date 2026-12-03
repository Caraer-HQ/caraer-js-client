# Filter

DTO representing a filter composed of filter groups for querying records. The filter groups are combined using a logical OR operation. The filter items within each group are combined using a logical AND operation.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**strict** | **boolean** | Reject stale or unreadable filter properties instead of dropping conditions. Recommended for exports and automation. | [optional] [default to undefined]
**groups** | [**Set&lt;FilterGroup&gt;**](FilterGroup.md) | A collection of filter groups. | [optional] [default to undefined]
**eventParticipantUuids** | **Array&lt;string&gt;** | Optional participant UUIDs for event records, intersected with the ordinary filter before paging. Omit for all; an empty list matches none. Uses organiser plus the effective Event trait attendee relations. | [optional] [default to undefined]

## Example

```typescript
import { Filter } from '@caraer/client';

const instance: Filter = {
    strict,
    groups,
    eventParticipantUuids,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
