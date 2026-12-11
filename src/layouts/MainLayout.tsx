
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function MainLayout() {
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
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
