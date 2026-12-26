A Skeleton is one gray shape that slowly fades in and out. Put several together in the layout of the content that is still loading, so that nothing moves when it arrives.

When you do not know that layout, use a [Spinner](/components/spinner).

## Size

Only `line` has a height. Set the width, and the height of the other shapes, with `className`.

```tsx
<Skeleton type="circle" className="size-10" />
<Skeleton type="line" className="w-24" />
<Skeleton className="h-28 w-52" />
```

## Skeleton Text

`SkeletonText` is a real text with light that moves across it. Use it for a line such as "Summarizing the conversation..." while an answer is being written. Give it `w-fit` inside a grid or a column, so that the light crosses only the text.

## Examples

### basic: Messages, a Picture and Text
