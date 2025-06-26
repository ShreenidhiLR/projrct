'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { store, persistor } from '../store';
import { useSelector } from 'react-redux';

function AppTheme({ children }: { children: React.ReactNode }) {
    const isDarkMode = useSelector((state: any) => state.table.isDarkMode);

    const theme = createTheme({
        palette: {
            mode: isDarkMode ? 'dark' : 'light',
        },
    });

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Provider store={store}>
                    <PersistGate loading={null} persistor={persistor}>
                        <AppTheme>
                            {children}
                        </AppTheme>
                    </PersistGate>
                </Provider>
            </body>
        </html>
    );
}