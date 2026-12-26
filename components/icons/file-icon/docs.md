A File Icon is a small page with a symbol for the kind of file. It stands before the name of a file in an [Attachment](/components/attachment), which already draws it for you.

## How the Symbol Is Chosen

`contentType` is checked first, then the extension in `name`. Any other file is a blank page.

| Symbol | Files |
|---|---|
| Picture | `contentType` starts with `image/` |
| Video | `contentType` starts with `video/` |
| Photoshop | `contentType` is `image/vnd.adobe.photoshop` |
| PDF | `.pdf` |
| After Effects | `.aep` and others that start with `.ae` |
| Sketch | `.sketch` |
| Illustrator | `.ai` |
| Archive | `.zip`, `.rar`, `.7z`, `.tar`, `.tar.gz` |
| Code | `.js`, `.ts`, `.json`, `.py`, `.java`, `.sh` and many others |
| Document | `.txt`, `.md`, `.doc`, `.docx`, `.ppt`, `.pptx`, `.log` and others |
| Spreadsheet | `.xls`, `.xlsx`, `.csv`, `.numbers` |
| Web page | `.html`, `.xml`, `.css` and others, or the `contentType` `image/svg+xml` |
| Audio | `.mp3`, `.wav`, `.ogg`, `.flac`, `.opus`, `.aiff` |

<Info>
A name such as `photo.png` alone gives a blank page. Set `contentType` to get the symbol for a picture or video. Discord does not know the type of a file in a message, so there it shows the blank page too.
</Info>

## Examples

### types: Kinds of Files
