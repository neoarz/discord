import { searchEntries } from '~/content.server';

/** A file of its own, because only the search needs it. */
export const loader = () => Response.json(searchEntries);
