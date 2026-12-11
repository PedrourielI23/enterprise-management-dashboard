
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
} from '@mui/material';

function App() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                p: 3,
            }}
        >
            <Card sx={{ width: '100%', maxWidth: 500 }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" gutterBottom>
                        Enterprise Hub
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        Enterprise Management Dashboard
                    </Typography>

                    <Button variant="contained">
                        Get started
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}

export default App;
