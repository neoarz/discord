import { useLayoutEffect } from 'react';
const SPACING = 8;
/** Opens a list in the top layer below its field, or above it when there is too little room. The top layer is never clipped by a form that scrolls. */
export function useAppSelectPopover(fieldRef, listRef, isShown) {
    useLayoutEffect(() => {
        const field = fieldRef.current;
        const list = listRef.current;
        if (!isShown || !field || !list)
            return;
        list.showPopover();
        const place = () => {
            const { left, top, bottom, width } = field.getBoundingClientRect();
            const below = bottom + SPACING;
            const above = top - SPACING - list.offsetHeight;
            const isBelow = below + list.offsetHeight <= window.innerHeight || above < 0;
            Object.assign(list.style, { left: `${left}px`, width: `${width}px`, top: `${isBelow ? below : above}px` });
        };
        place();
        const size = new ResizeObserver(place);
        size.observe(field);
        size.observe(list);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            size.disconnect();
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [fieldRef, listRef, isShown]);
}
