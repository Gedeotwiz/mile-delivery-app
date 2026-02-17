import { Text as UIText } from '@ui-kitten/components';
import React from 'react';
import type { StyleProp, TextStyle } from 'react-native';

interface Props {
  fontWeight?: 'normal' | 'bold';
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
}

export const Text = ({
  fontWeight = 'normal',
  style,
  children,
  ...props
}: Props) => {
  return (
    <UIText
      {...props}
      style={[
        {
          fontSize: 15,
          fontFamily:
            fontWeight === 'normal' ? 'Lexend_400Regular' : 'Lexend_700Bold',
          flexShrink: 1,
        },
        style,
      ]}
    >
      {children}
    </UIText>
  );
};

export default Text;
