/** @format */

import { useKeepAwake } from 'expo-keep-awake';
import { Platform } from 'react-native';

export function useKeepAwakeIfNative() {
  // Hooks always called in the same order
  useKeepAwake();
  // Effectively do nothing on web
  if (Platform.OS === 'web') {
    return;
  }
}
