/** @format */

import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function Login() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text>Mail Delivery</Text>
      <TouchableOpacity onPress={() => router.replace('/(dashboard)/(tabs)')}>
        <Text style={styles.link}>Go To Home</Text>
      </TouchableOpacity>
    </View>
  );
}
export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  link: {
    color: Colors.Primary,
  },
});
