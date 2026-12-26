A GIF Picker is the GIFs tab of the message box. Place it inside an [Expression Picker](/components/expression-picker).

It does not load GIFs. You pass the `categories` or `results`, and it draws what you set.

## What It Shows

| You set | It shows |
|---|---|
| `categories` | The search bar and the tiles |
| `results` | The search bar and the GIFs, with a back arrow |
| `results` and `title` | The name of a category and its GIFs, without a search bar |
| `results`, `title` and `favorites` | Your favorites, with a search bar beside the title |
| `loading` | Gray tiles in place of any of these |

The usual path is: draw the categories, pass `title` and `results` when `onSelectCategory` is called, and remove both when `onBack` is called.

The search bar does not filter anything. Load GIFs that match in `onQueryChange` and pass them as `results`. When the text is empty, remove `results` to show the categories again.

## Examples

### basic: Categories

### results: Results and Empty Favorites

The second one has `favorites` and an empty list, so it explains how to add a favorite.
