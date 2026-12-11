
import { Box, Typography } from '@mui/material';

export function NotFoundPage() {
    return (
        <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography
                variant="h2"
                sx={{ fontWeight: 700 }}
            >
                404
            </Typography>

            <Typography variant="h5" gutterBottom>
                Page not found
            </Typography>

            <Typography sx={{ color: 'text.secondary' }}>
                The requested page does not exist.
            </Typography>
        </Box>
    );
}
