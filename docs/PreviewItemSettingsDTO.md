# PreviewItemSettingsDTO

Data Transfer Object for PreviewItemSettings, used for transferring preview item settings.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**showIcon** | **boolean** | Whether the preview item should show the icon. | [optional] [default to undefined]
**iconPadding** | **number** | The padding of the icon. | [optional] [default to undefined]
**iconColor** | **string** | The color of the icon. | [optional] [default to undefined]
**iconSize** | **number** | The size of the icon. | [optional] [default to undefined]
**defaultValue** | **string** | The default value of the preview item. | [optional] [default to undefined]
**editable** | **boolean** | Whether this preview property is editable inline. | [optional] [default to undefined]
**dividerRows** | **number** | Rows covered by a vertical divider, including its starting row. Defaults to one. | [optional] [default to undefined]
**gridTile** | [**GridTile**](GridTile.md) | Optional placement in the 12-column preview grid. Coordinates start at zero. Absent for automatic sizing. | [optional] [default to undefined]
**relatedPreview** | **string** | Related record preview identifier. V2 defaults to pill. | [optional] [default to undefined]
**relationFields** | **{ [key: string]: Array&lt;string&gt;; }** |  | [optional] [default to undefined]
**relationSelection** | **{ [key: string]: Array&lt;string&gt;; }** |  | [optional] [default to undefined]
**relationProperty** | [**RelationBinding**](RelationBinding.md) | Read-only value of one property on a linked record edge. | [optional] [default to undefined]
**relatedRecord** | [**RelationBinding**](RelationBinding.md) | One linked record label and a count of other records. | [optional] [default to undefined]
**relatedDisplay** | **string** | Layout for related records. Defaults to list. | [optional] [default to undefined]
**additionalRelatedObjects** | [**Array&lt;RelatedTarget&gt;**](RelatedTarget.md) | Subsequent related objects in display order, after relatedObject. | [optional] [default to undefined]
**helpText** | **string** | The help text of the preview item. | [optional] [default to undefined]
**paragraph** | **string** | The paragraph of the preview item p, h1, h2, h3, h4, h5, h6. | [optional] [default to undefined]
**showColor** | **boolean** | Whether the preview item should show the color of the select option. | [optional] [default to undefined]
**showBorder** | **boolean** | Whether the preview item should show the border around the select option. | [optional] [default to undefined]
**buttonType** | **string** | What type the button should be (primary, secondary or tertiary) | [optional] [default to undefined]
**showFavicon** | **boolean** | Whether to show the favicon of the button URL. | [optional] [default to undefined]

## Example

```typescript
import { PreviewItemSettingsDTO } from '@caraer/client';

const instance: PreviewItemSettingsDTO = {
    showIcon,
    iconPadding,
    iconColor,
    iconSize,
    defaultValue,
    editable,
    dividerRows,
    gridTile,
    relatedPreview,
    relationFields,
    relationSelection,
    relationProperty,
    relatedRecord,
    relatedDisplay,
    additionalRelatedObjects,
    helpText,
    paragraph,
    showColor,
    showBorder,
    buttonType,
    showFavicon,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
