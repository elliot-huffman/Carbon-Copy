'use client';

import { configureStore } from '@reduxjs/toolkit';
import { layoutSlice } from './slice/layout';

/** Global state management for the application that persists across page navigation. */
export const store = configureStore({
    'reducer': {
        'rootLayout': layoutSlice.reducer
    }
})

/** Data structure that represents the entire Redux state. */
export type RootState = ReturnType<typeof store.getState>;
