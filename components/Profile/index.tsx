import { Colors } from '@/constants/theme';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import { Ratting } from '../Home/Rating';
import { ProfileInfo } from './ProfileInfo';

export const Profile = () => {
  return (
    <Layout style={styles.container}>
      <ProfileInfo />
      <Ratting />
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ThreeZero,
    paddingTop: 26,
    paddingHorizontal: 10,
  },
});
