/** @format */

import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React from 'react';

export const useHideTab = () => {
  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      navigation.getParent()?.setOptions({ tabBarStyle: { display: 'block' } });

      return () => {
        navigation
          .getParent()
          ?.setOptions({ tabBarStyle: { display: 'block' } });
      };
    }, [navigation]),
  );

  return null;
};
