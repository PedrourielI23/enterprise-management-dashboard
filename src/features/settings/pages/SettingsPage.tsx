
import { Box, Typography } from '@mui/material';

export function SettingsPage() {
    return (
        <Box>
            <Typography
                variant="h4"
                component="h1"
                gutterBottom
            >
                Settings
            </Typography>

            <Typography sx={{ color: 'text.secondary' }}>
                Manage application preferences.
            </Typography>
        </Box>
    );
}
