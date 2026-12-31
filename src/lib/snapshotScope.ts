import { createContext, useContext } from 'react';
import { isSnapshotRender } from './prerender';

/** True inside a section (components/ui/Island.tsx) while it takes over its prerendered HTML, after the page itself has. */
export const SnapshotScope = createContext(false);

/** isSnapshotRender() for components, wherever they are on the page: show what the snapshot shows while this is true. */
export const useSnapshotRender = () => useContext(SnapshotScope) || isSnapshotRender();
