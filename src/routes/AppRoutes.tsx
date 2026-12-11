
import { Routes, Route } from 'react-router-dom';

import { MainLayout } from '../layouts/MainLayout';

import { DashboardPage } from '../features/dashboard/pages/DashboardPage';
import { UsersPage } from '../features/users/pages/UsersPage';
import { SettingsPage } from '../features/settings/pages/SettingsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<DashboardPage />} />

                <Route
                    path="users"
                    element={<UsersPage />}
                />

                <Route
                    path="settings"
                    element={<SettingsPage />}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />
            </Route>
        </Routes>
    );
}
