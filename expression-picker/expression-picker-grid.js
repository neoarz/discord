export const PICKER_PULSE = 'after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-[3px] after:border-dc-yellow-300 after:opacity-0 motion-safe:after:animate-[dc-picker-ripple_250ms_ease-out]';
export function pickerSectionInView(list, offset) {
    const top = list.getBoundingClientRect().top + offset;
    return Array.from(list.children).findLast((section) => section.getBoundingClientRect().top <= top)?.getAttribute('aria-label');
}
export function pickerCellId(listId, section, name = '') {
    return `${listId}-${encodeURIComponent(section)}/${encodeURIComponent(name)}`;
}
// Rows can end early at a section boundary or a collapsed server.
export function pickerGridTarget(event, list) {
    if (event.currentTarget === list && !(event.target instanceof HTMLElement && event.target.hasAttribute('data-discord-cell')))
        return;
    if (!list || event.nativeEvent.isComposing || !['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter'].includes(event.key))
        return;
    const cells = [...list.querySelectorAll('[data-discord-cell]')];
    if (!cells.length)
        return;
    const index = cells.findIndex((cell) => event.currentTarget === list ? cell === event.target : cell.hasAttribute('data-discord-inspected'));
    if (index === 0 && event.key === 'ArrowLeft')
        return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'Enter' && event.repeat)
        return;
    const current = cells[index];
    if (!current)
        return cells[0];
    if (event.key === 'Enter')
        return current;
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    let next = cells[index + direction];
    if (event.key === 'Home' || event.key === 'End') {
        const y = current.getBoundingClientRect().y;
        const inRow = (cell) => event.ctrlKey || Math.abs(cell.getBoundingClientRect().y - y) < 2;
        next = event.key === 'Home' ? cells.find(inRow) : cells.findLast(inRow);
    }
    else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        const { x, y } = current.getBoundingClientRect();
        let row;
        let distance = Infinity;
        for (let i = index + direction; cells[i]; i += direction) {
            const cell = cells[i];
            if (!cell)
                break;
            const rect = cell.getBoundingClientRect();
            if (Math.abs(rect.y - y) < 2)
                continue;
            row ??= rect.y;
            if (Math.abs(rect.y - row) >= 2)
                break;
            if (Math.abs(rect.x - x) < distance) {
                distance = Math.abs(rect.x - x);
                next = cell;
            }
        }
        if (row === undefined)
            return;
    }
    if (!next)
        return;
    const bounds = list.getBoundingClientRect();
    const rect = next.getBoundingClientRect();
    if (rect.top < bounds.top + 32)
        list.scrollTop -= bounds.top + 32 - rect.top;
    else if (rect.bottom > bounds.bottom)
        list.scrollTop += rect.bottom - bounds.bottom;
    if (event.currentTarget === list)
        next.focus({ preventScroll: true });
    return next;
}
