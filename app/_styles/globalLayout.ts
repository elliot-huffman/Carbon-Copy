'use client';

import { makeStyles, tokens } from '@fluentui/react-components';

/** List of styles for the layout root component. */
export const useLayoutStyleList = makeStyles({
    'default': {
        'margin': 0
    },
    'htmlRoot': {
        'backgroundColor': tokens.colorNeutralBackground1,
        'overflow': 'hidden',
        'scrollbarGutter': 'unset'
    },
    'themeProvider': {
        'height': '100vh',
        'width': '100vw'
    }
})
