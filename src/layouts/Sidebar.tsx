
import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
} from '@mui/material';
import { NavLink } from 'react-router-dom';

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

const menuItems = [
    {
        label: 'Dashboard',
        path: '/',
        icon: DashboardOutlinedIcon,
    },
    {
        label: 'Users',
        path: '/users',
        icon: PeopleOutlineIcon,
    },
    {
        label: 'Settings',
        path: '/settings',
        icon: SettingsOutlinedIcon,
    },
];

export function Sidebar() {
    return (
        <Box
            component="aside"
            sx={{
                width: 250,
                minHeight: '100vh',
                flexShrink: 0,
                bgcolor: '#0F172A',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
    Enterprise Hub
</Typography>
                <Typography
                    variant="caption"
                    sx={{ color: '#94A3B8' }}
                >
                    Management System
                </Typography>
            </Box>

            <Divider sx={{ borderColor: '#334155' }} />

            <Box component="nav" sx={{ px: 2, pt: 3 }}>
                <Typography
                    variant="caption"
                    sx={{ color: '#94A3B8' }}
                >
                    WORKSPACE
                </Typography>

                <List>
                    
{menuItems.map((item) => (
    <ListItemButton
        key={item.path}
        component={NavLink}
        to={item.path}
        end={item.path === '/'}
        sx={{
            borderRadius: 1,
            mb: 1,

            '&:hover': {
                bgcolor: '#1E293B',
            },

            '&.active': {
                bgcolor: 'primary.main',
                color: '#FFFFFF',

                '&:hover': {
                    bgcolor: 'primary.dark',
                },

                '& .MuiListItemIcon-root': {
                    color: '#FFFFFF',
                },
            },
        }}
    >
        <ListItemIcon
            sx={{
                color: '#CBD5E1',
                minWidth: 40,
            }}
        >
            <item.icon />
        </ListItemIcon>

        <ListItemText primary={item.label} />
    </ListItemButton>
))}

                </List>
            </Box>

            <Box sx={{ mt: 'auto', p: 3 }}>
                <Typography
                    variant="caption"
                    sx={{ color: '#94A3B8' }}
                >
                    Enterprise Hub v1.0
                </Typography>
            </Box>
        </Box>
    );
}
