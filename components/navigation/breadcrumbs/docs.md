Breadcrumbs show how you got to a page, such as Integrations, then Webhooks. Discord uses them on the pages inside a settings page. They can also show the steps of a process.

Give the earlier pages an `onClick` so that people can go back.

```tsx
<Breadcrumbs items={[{ label: 'Integrations', onClick: goBack }, { label: 'Webhooks' }]} />
```

## Examples

### basic: Paths and Steps
