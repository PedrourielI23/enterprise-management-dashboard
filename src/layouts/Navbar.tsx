
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    IconButton,
    Badge,
    Avatar,
    Stack,
} from '@mui/material';

import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';

export function Navbar() {
    return (
        <AppBar
            position="static"
            color="inherit"
            elevation={0}
            sx={{
                bgcolor: 'background.paper',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar
                sx={{
                    justifyContent: 'space-between',
                }}
            >
                <Typography
                    variant="h6"
                    sx={{ fontWeight: 600 }}
                >
                    Overview
                </Typography>

                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: 'center' }}
                >
                    <IconButton aria-label="Notifications">
                        <Badge badgeContent={3} color="error">
                            <NotificationsOutlinedIcon />
                        </Badge>
                    </IconButton>

                    <Avatar
                        sx={{
                            bgcolor: 'primary.main',
                            width: 38,
                            height: 38,
                        }}
                    >
                        UR
                    </Avatar>

                    <Box>
                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                        >
                            Uriel
                        </Typography>

                        <Typography
                            variant="caption"
                            sx={{ color: 'text.secondary' }}
                        >
                            Administrator
                        </Typography>
                    </Box>
                </Stack>
            </Toolbar>
        </AppBar>
    );
}
