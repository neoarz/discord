A Role List shows the roles of a member as pills that move to the next line when they do not fit. The [User Profile Popout](/components/user-profile-popout) draws one from its `roles`.

For a single role, use a [Role Pill](/components/role-pill).

## Hide Roles That Do Not Fit

Set `maxLines` to limit the height. The list measures its width, also when that changes, and hides the rest behind a button such as "+3". A click shows all roles, and an arrow hides them again.

Without `maxLines`, every role is drawn.

## Change the Roles

With `editable`, a cross on each role calls `onRemove`, and the button at the end calls `onAdd`. Override `canRemove` on a single role or `canAdd` on the list when those permissions differ. The list does not change by itself, so keep the roles in your own state.

```tsx
const [roles, setRoles] = useState(member.roles);

<RoleList
  editable
  roles={roles}
  onAdd={openRoleMenu}
  onRemove={(role) => setRoles(roles.filter((other) => other !== role))}
/>
```

## Examples

### basic: States

From top to bottom: two lines, the same list opened, a list you can change, and one without roles.
