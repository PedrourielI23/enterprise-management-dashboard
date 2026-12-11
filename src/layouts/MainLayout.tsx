
import type { ReactNode } from 'react';
import { Box } from '@mui/material';

import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                minHeight: '100vh',
                bgcolor: 'background.default',
            }}
        >
            <Sidebar />

            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Navbar />

                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        p: 3,
                    }}
                >
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
