A Table shows many things of the same kind, one in each row. It only draws the rows. Sorting, filtering and selecting are up to you: change your data, then set `sorted`, `filtered` and `selected` to match.

## Table Parts

TableHead already holds the row for its headings, so put each TableHeading directly inside it. The rows go in a normal `tbody`.

```tsx
<Table>
  <TableHead>
    <TableHeading sorted="ascending" filterable onFilter={openFilters}>Name</TableHeading>
    <TableHeading>Role</TableHeading>
  </TableHead>
  <tbody>
    <TableRow>
      <TableCell>neo</TableCell>
      <TableCell>Host</TableCell>
    </TableRow>
  </tbody>
</Table>
```

- The width of a column comes from the `className` of its TableHeading
- To select rows, put a [Checkbox](/components/checkbox) in the first cell and set `selected` on the row
- With `compact`, set it on every cell except the one with the checkbox

## Examples

### basic: Members
