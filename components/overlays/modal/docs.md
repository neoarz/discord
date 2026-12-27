A Modal is a window in the middle of the screen that asks for something before you go on. Discord uses it for its own questions, and for the forms of apps.

It draws only the window. Place it in a [Modal Layer](/components/modal-layer) to darken the page and to open and close it. For the fields of a form, use [App Field](/components/app-field) or [Field](/components/field).

## Buttons

| `actions` | Result |
|---|---|
| Not set | Cancel and Submit, which call `onClose` and `onSubmit` |
| Your own [buttons](/components/button) | Only those buttons |
| `null` | No buttons and no space for them |

The buttons share the full width. With `footerStart`, they move to the right and keep their own width. Use `size="md"` for them.

`submitLabel`, `submitDisabled` and `loading` change the Submit button, so they do not affect your own `actions`. The keyboard shortcut calls `onSubmit` either way.

## Scrolling

The header and the buttons stay in place while the content scrolls. Lines appear above and below the content as soon as it does not fit. Give the window a height with `className`, or let the screen limit it.

## Classic Modal

`ModalClassic` is Discord's older window, with a band behind the buttons. Discord still uses it for creating a server and following a channel. It has no buttons of its own: pass them to `footer`.

`ModalClassicClose` is its close button. You only need it with your own `header`.

## Examples

### app-form: App Form

### header: Header and Footer

With a badge, a subtitle, a notice and a checkbox beside the buttons.

### hero: Picture

An `image` centers the header. Set `gradient` for a purple fade or choose a color such as `blue` or `nitro-pink`.

### list: List

A search bar stays above the servers while they scroll. There is no close button.

### scrolling: Long Form

The form is taller than the window and is being sent.
