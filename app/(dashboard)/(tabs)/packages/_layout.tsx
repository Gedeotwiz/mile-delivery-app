/** @format */

import { Stack } from 'expo-router';
import React from 'react';

const PackageLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: { fontFamily: 'Lexend_700Bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
};
export default PackageLayout;
