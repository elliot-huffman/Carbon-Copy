'use client';

import { setTheme, themeTypeSelector } from '@/store/slice/layout';
import { store } from '@/store/store';
import { FluentProvider, webDarkTheme, webLightTheme } from '@fluentui/react-components';
import { Suspense, useCallback, useEffect, useMemo } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { useLayoutStyleList } from './_styles/globalLayout';

/** Structure of the inputs for the root layout. */
interface RootLayoutProps {
    /** Page content to render. */
    'children': React.ReactNode
}

function RootContent(props: RootLayoutProps): React.ReactNode {
    /** Dispatcher used to modify the global redux state. */
    const dispatch = useDispatch()

    /** Flag that indicates which type of theme should be rendered. */
    const requestedTheme = useSelector(themeTypeSelector);

    /** List of styles used for the root layout. */
    const computedLayoutStyleList = useLayoutStyleList()

    /** Handles the event that is triggered when the preferred color scheme changes. */
    const themeColorChangeHandler = useCallback((eventMetadata: MediaQueryListEvent): void => {
        // Update the current theme type in the global state
        dispatch(setTheme(eventMetadata.matches ? 'light' : 'dark'));
    }, [dispatch])

    // Ensure that the global theme matches the user's requested color scheme
    useEffect(() => {
        /** Container for a query that detects the requested color scheme. */
        const cssColorQuery = window.matchMedia('(prefers-color-scheme: light)');

        // Update the global state to match the requested color scheme
        dispatch(setTheme(cssColorQuery.matches ? 'light' : 'dark'));

        // Register an event listener to detect changes in the requested color scheme
        cssColorQuery.addEventListener('change', themeColorChangeHandler);

        // Remove the event listener on cleanup operation
        return () => { cssColorQuery.removeEventListener('change', themeColorChangeHandler) }
    }, [themeColorChangeHandler, dispatch])

    /** Computed rendering theme to use for the Fluent UI Components. */
    const currentTheme = useMemo(() => {
        // Check if light theme is requested
        if (requestedTheme === 'light') { return webLightTheme }

        // Fall back to dark theme if no match
        return webDarkTheme
    }, [requestedTheme])

    // Render the content for root HTML for the project
    return (
        <FluentProvider theme={ currentTheme } applyStylesToPortals className={ computedLayoutStyleList.themeProvider }>
            <html lang="en" className={ computedLayoutStyleList.htmlRoot }>
                <head>
                    <title>Carbon Copy</title>
                    <meta name="description" content="Automatically fill pre-defined forms/documents." />
                </head>
                <body className={ computedLayoutStyleList.default }>
                    <Suspense fallback="Loading...">
                        { props.children }
                    </Suspense>
                </body>
            </html>
        </FluentProvider>
    )
}

export default function RootLayout(props: RootLayoutProps): React.ReactNode {
    // Render the core HTML
    return (
        <Provider store={ store }>
            <RootContent { ...props } />
        </Provider>
    );
}

/** Ensure that only static HTML features are available and no server side functionality is used. */
export const dynamic = 'error';
