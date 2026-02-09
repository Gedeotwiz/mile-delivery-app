/** @format */

import { Colors } from '@/constants/theme';
import { useKeepAwakeIfNative } from '@/hooks/useKeepAwakeIfNative';
import * as eva from '@eva-design/eva';
import {
  Lexend_400Regular,
  Lexend_700Bold,
  useFonts,
} from '@expo-google-fonts/lexend';
import { ApplicationProvider } from '@ui-kitten/components';
import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  useKeepAwakeIfNative();

  const [fontLoaded] = useFonts({ Lexend_400Regular, Lexend_700Bold });

  if (!fontLoaded) {
    return null;
  }

  return (
    <ApplicationProvider
      {...eva}
      theme={{ ...eva.light, 'color-primary-500': Colors.Primary }}
      customMapping={{
        ...eva.mapping,
        strict: {
          ...eva.mapping.strict,
          'text-font-family': 'Lexend_400Regular',
          'text-heading-1-font-family': 'Lexend_400Regular',
        },
        components: {
          Button: {
            appearances: {
              filled: {
                text: {
                  fontFamily: 'Lexend_700Bold',
                },
              },
              outline: {
                text: {
                  fontFamily: 'Lexend_700Bold',
                },
              },
              ghost: {
                text: {
                  fontFamily: 'Lexend_700Bold',
                },
              },
            },
          },
        },
      }}
    >
      <SafeAreaProvider>
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: Colors.Black,
            padding: 0,
            paddingBottom: 40,
          }}
          edges={[]}
        >
          <StatusBar
            backgroundColor={Colors.Black}
            barStyle={'dark-content'}
            translucent={false}
          />
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
          </Stack>
        </SafeAreaView>
      </SafeAreaProvider>
    </ApplicationProvider>
  );
}
