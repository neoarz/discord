Discord shows tags above the posts, where they filter the list, and on each [Forum Post](/components/forum-post).

## Label or Button

A tag is a plain label until you set `onClick` or `removable`. `variant` only colors a label.

```tsx
<ForumTag name="Question" />
<ForumTag name="Question" selected={isActive} onClick={toggle} />
<ForumTag name="Question" removable onClick={remove} />
```

The tag does not keep its own state. Set `selected` again, or take the tag away, in `onClick`.

## Tags That Do Not Fit

Place a ForumTagOverflow after the last tag and give it the rest. It draws their number, and the tags themselves in its tooltip.

```tsx
<ForumTagOverflow tags={[{ name: 'Party games' }, { name: 'Solo' }]} />
```

## Examples

### basic: Tags
