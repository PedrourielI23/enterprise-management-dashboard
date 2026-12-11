
import { Box, Typography } from '@mui/material';

export function UsersPage() {
    return (
        <Box>
            <Typography
                variant="h4"
                component="h1"
                gutterBottom
            >
                Users
            </Typography>

            <Typography sx={{ color: 'text.secondary' }}>
                Manage users, roles and permissions.
            </Typography>
        </Box>
    );
}
