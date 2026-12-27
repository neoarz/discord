An App Loader fills the window while Discord starts and connects. The logo animates unless you prefer reduced motion. Under it is a tip, or news about an outage. `AppLoaderCrash` is the page you see after Discord has crashed.

Both fill the height of their parent. Set a height with `className` when the parent has none.

## Tips and Outages

Without a `title`, the children are a tip under "Did you know". With a `title`, they tell more about an outage.

```tsx
<AppLoader>You can press the up arrow to edit your last message.</AppLoader>
<AppLoader title="Messages are slow to send">We found the cause and are working on a fix.</AppLoader>
```

Set `showProblems` when the connection takes too long. Discord does this after ten seconds. The component does not count them for you.

## Examples

### basic: Loading With a Tip

### outage: Outage

### crashed: After a Crash
