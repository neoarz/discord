A Code Block shows several lines of code in a box, with colors for the language. Point at it to copy the code.

In the text of a [Message](/components/message), write three backticks before and after the code, with the language after the first three. Use this component for code that is not part of a text.

## Colors

The colors come from the highlighter Discord uses, which comes with the package and loads with the first code block. Code stays plain until then.

- Every language Discord knows works, also by its short names, such as `js`, `py` or `sh`
- `ansi` reads the color codes of a terminal, such as `\u001b[31m` for red
- An unknown language gives plain code
- Code of more than 10,000 characters, or with a line of more than 1,000, stays plain

`useHighlight(code, language)` returns the colored `html` for code in a box of your own.

## Examples

### typescript: TypeScript

### markdown: In a Message

Two blocks written with backticks, in `diff` and `json`.

### terminal: Terminal Colors
