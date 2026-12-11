
import {
    Box,
    Typography,
    Card,
    CardContent,
} from '@mui/material';

import { MainLayout } from './layouts/MainLayout';

function App() {
    return (
        <MainLayout>
            <Box>
                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom
                >
                    Dashboard
                </Typography>

                <Typography
                    sx={{
                        color: 'text.secondary',
                        mb: 3,
                    }}
                >
                    Welcome to Enterprise Hub.
                    Here is your business overview.
                </Typography>

                <Card>
                    <CardContent>
                        <Typography variant="h6">
                            Welcome, Uriel
                        </Typography>

                        <Typography
                            sx={{ color: 'text.secondary' }}
                        >
                            Your enterprise management
                            dashboard is ready.
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
        </MainLayout>
    );
}

export default App;
