# ShowItem

DTO representing an item with properties defined for displaying and handling in UI related operations.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**relationSort** | [**RelationPillSort**](RelationPillSort.md) | Ordering of related-record pills within this column; does not sort the result rows. | [optional] [default to undefined]
**relationProperties** | [**Array&lt;RelationColumn&gt;**](RelationColumn.md) | Ordered edge properties. Each property on an All column must name its relation. | [optional] [default to undefined]
**relationRows** | **boolean** | Render one full row per visible link on this column, preserving parent pagination. | [optional] [default to undefined]
**object** | **string** | The name of the object to which this pagination item belongs. | [optional] [default to undefined]
**relation** | **string** | The relationship between objects. | [optional] [default to undefined]
**relationDirection** | **string** | Optional relation direction: outgoing (related→main), incoming (main→related), or omit for undirected. | [optional] [default to undefined]
**property** | **string** | The name of the property within the object. | [optional] [default to undefined]
**separator** | **string** | Separator string used to visually separate this item. | [optional] [default to undefined]
**sticky** | **boolean** | Flag indicating whether this item is sticky and will stay fixed in the list. | [optional] [default to false]
**width** | **number** | Width of the item in pixels. | [optional] [default to undefined]
**calculationFunction** | **string** | Calculation function used to calculate the value of the item. | [optional] [default to undefined]
**calculationResult** | **any** | Result of the calculation. | [optional] [default to undefined]

## Example

```typescript
import { ShowItem } from '@caraer/client';

const instance: ShowItem = {
    relationSort,
    relationProperties,
    relationRows,
    object,
    relation,
    relationDirection,
    property,
    separator,
    sticky,
    width,
    calculationFunction,
    calculationResult,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
