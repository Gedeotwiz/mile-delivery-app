/** @format */

import { Colors } from '@/constants/theme';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

interface IProps {
  title: string;
  subTitle?: string;
}

const Header = ({ title, subTitle }: IProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{title}</Text>
          {subTitle && <Text style={styles.subtitle}>{subTitle}</Text>}
        </View>

        <Image
          source={{ uri: 'https://i.pravatar.cc/100' }}
          style={styles.avatar}
          resizeMode="cover"
        />
      </View>

      <View style={styles.shape} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.ThreeZero,
  },

  header: {
    backgroundColor: Colors.Primary,
    paddingHorizontal: 25,
    height: 100,
    paddingTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderBottomLeftRadius: 40,
  },

  title: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: '700',
  },

  subtitle: {
    color: Colors.DNine,
    marginTop: 4,
    fontSize: 14,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  shape: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',

    borderTopWidth: 30,
    borderLeftWidth: 60,

    borderTopColor: 'transparent',
    borderLeftColor: Colors.Primary,
    zIndex: 50,

    position: 'absolute',
    bottom: -20,
    right: 0,

    transform: [{ rotate: '180deg' }],
  },
});
