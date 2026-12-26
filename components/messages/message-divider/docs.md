A Message Divider shows where a new day or your unread messages start. Place it between two [messages](/components/message) in a [Chat](/components/chat).

## Date and Unread

Put a date inside it where a new day starts. Set `unread` above the first message you have not read. When both are in the same place, use one divider with the date and `unread`.

```tsx
<MessageDivider>December 24, 2026</MessageDivider>
<MessageDivider unread />
<MessageDivider unread>December 25, 2026</MessageDivider>
```

## Examples

### basic: Date and New Messages
