A Collapsible splits a long app message into parts that you open one by one. Several parts can be open at the same time.

Place it in a [Message](/components/message), where it has a box of its own, or in a [Container](/components/container), where it has none. Discord does not allow a Collapsible inside another one.

## Items

Each part is a `CollapsibleItem`. It holds a [Text Display](/components/text-display), [Section](/components/section), [Action Row](/components/action-row), [Media Gallery](/components/media-gallery), [Component File](/components/component-file) or [Separator](/components/separator).

```tsx
<Collapsible>
  <CollapsibleItem label="How do I join?" defaultOpen>
    <TextDisplay>Press **Join** under the event.</TextDisplay>
  </CollapsibleItem>
  <CollapsibleItem label="Which games do we play?" description="Changes every week">
    <TextDisplay>The one with the most votes.</TextDisplay>
  </CollapsibleItem>
</Collapsible>
```

An item opens and closes itself. `defaultOpen` only sets how it starts.

## Collapsible Limits

Discord enforces these limits when your app sends the message.

| Part | Limit |
|---|---|
| Items in a Collapsible | 10 items |
| `label` | 100 characters |
| `description` | 100 characters |

## Examples

### basic: In a Message and in a Container
