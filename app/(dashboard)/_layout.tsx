/** @format */

import { Stack } from 'expo-router';
import React from 'react';

const DashboardLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: { fontFamily: 'Lexend_700Bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
};
export default DashboardLayout;
