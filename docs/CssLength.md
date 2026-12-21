# CssLength

A number means pixels. A CSS string accepts px, %, em, rem, vh, vw or no suffix (unitless). Examples include 16, 50%, 1.25rem and the string 1.5. An object with value and optional unit defaults to px. Pixel values read back as numbers.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**value** | **number** |  | [default to undefined]
**unit** | **string** |  | [optional] [default to UnitEnum_Px]

## Example

```typescript
import { CssLength } from '@caraer/client';

const instance: CssLength = {
    value,
    unit,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
