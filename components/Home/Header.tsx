/** @format */

import { Colors } from '@/constants/theme';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Welcome Back John!!!</Text>
          <Text style={styles.subtitle}>Ready to deliver</Text>
        </View>

        <Image
          source={{ uri: 'https://i.pravatar.cc/100' }}
          style={styles.avatar}
        />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Black,
  },

  header: {
    backgroundColor: Colors.Primary,
    paddingHorizontal: 25,
    paddingVertical: 40,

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
});
