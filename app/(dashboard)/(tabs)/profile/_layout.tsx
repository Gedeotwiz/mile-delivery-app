/** @format */

import { Stack } from 'expo-router';
import React from 'react';

const ProfileLayout = () => {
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
export default ProfileLayout;
