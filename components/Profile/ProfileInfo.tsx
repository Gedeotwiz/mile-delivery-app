import { Colors } from '@/constants/theme';
import Entypo from '@expo/vector-icons/Entypo';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import Text from '../Shared/Text';

export const ProfileInfo = () => {
  return (
    <Layout style={styles.container}>
      <Layout style={styles.leftContainer}>
        <Layout
          style={{
            backgroundColor: 'transparent',
            paddingLeft: 6,
          }}
        >
          <Text fontWeight="bold" style={styles.title}>
            John Munikaranyuza
          </Text>
          <Text style={styles.text}>+250792234567</Text>
        </Layout>
        <Layout
          style={{
            backgroundColor: 'transparent',
            display: 'flex',
            flexDirection: 'row',
          }}
        >
          <Entypo name="dot-single" size={26} color={Colors.ZeroSix} />
          <Text style={styles.text}>Available for deliveries</Text>
        </Layout>
      </Layout>
      <Layout style={styles.rightContainer}>
        <Text fontWeight="bold" style={{ color: Colors.White }}>
          Edit
        </Text>
      </Layout>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Primary,
    borderWidth: 1,
    borderColor: Colors.FourSeven,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 10,
    padding: 10,
    marginBottom: 5,
  },
  leftContainer: {
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  rightContainer: {
    backgroundColor: Colors.Black,
    height: 26,
    paddingHorizontal: 16,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.FourSeven,
  },
  text: {
    color: Colors.DNine,
  },
  title: {
    color: Colors.White,
    fontSize: 16,
    paddingBottom: 5,
  },
});
