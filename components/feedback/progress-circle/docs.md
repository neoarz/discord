A Progress Circle shows progress where a bar has no room. Its children are drawn in the middle, such as an [Avatar](/components/avatar), an [Icon](/components/icon) or a number.

For a straight line, use a [Progress Bar](/components/progress-bar).

## Colors

The filled part takes the text color, so change it with a class. `trackColor` sets the empty part.

```tsx
<ProgressCircle label="Done" value={100} className="text-dc-text-feedback-positive" />
```

The children do not shrink to fit. Make them smaller than `size` minus the ring on both sides.

## Examples

### basic: Rings With Content
