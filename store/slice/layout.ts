'use client';

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';

/** Structure of the global state managed by this slice. */
interface layoutState {
    /** Flag that indicates if the UI should render in light or dark mode. */
    'themeType': 'light' | 'dark'
}

/** Initial values for the properties of this slice. */
const initialState: layoutState = {
    'themeType': 'dark'
};

export const layoutSlice = createSlice({
    // Initial values for the properties of this slice
    initialState,
    // Display name of the slice
    'name': 'Root Layout',
    // Functions that modify the state of this slice
    'reducers': {
        /**
         * Updates the current theme type used for rendering the UI.
         * @param state Instance of the global metadata store to be mutated.
         * @param action Value to use in the mutation of state, provided by the dispatch function.
         */
        'setTheme': (state, action: PayloadAction<layoutState['themeType']>) => {
            state.themeType = action.payload
        }
    }
})

// #region Selectors

/**
 * Retrieves the current theme type used for rendering the UI.
 * @param state Point in time capture of the global redux state.
 * @returns Returns the type of theme that should be rendered.
 */
export function themeTypeSelector(state: RootState): layoutState['themeType'] {
    // Return the specific property from the global state that matches the selector
    return state.rootLayout.themeType
}

// #endregion Selectors

// Extract and export the reducers defined in the slice so that they can be called by the dispatch function
export const {
    setTheme
} = layoutSlice.actions;
