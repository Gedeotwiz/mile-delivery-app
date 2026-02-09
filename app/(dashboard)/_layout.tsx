/** @format */

import Header from '@/components/Home/Header';
import { Stack } from 'expo-router';
import React from 'react';

const DashboardLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShadowVisible: false,
          headerBackVisible: false,
          header: () => <Header />,
        }}
      />
    </Stack>
  );
};
export default DashboardLayout;
