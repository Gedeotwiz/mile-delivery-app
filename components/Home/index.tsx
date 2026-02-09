/** @format */

import { Colors } from '@/constants/theme';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import StatisticCard from './statisticCard';

const Home = () => {
  return (
    <Layout style={styles.container}>
      <Layout style={styles.shape} />
      <StatisticCard />
    </Layout>
  );
};
export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Black,
  },
  shape: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',

    borderTopWidth: 60,
    borderLeftWidth: 60,

    borderTopColor: 'transparent',
    borderLeftColor: Colors.Primary,
    zIndex: 50,

    position: 'absolute',
    top: -25,
    right: 0,

    transform: [{ rotate: '180deg' }],
  },
});
