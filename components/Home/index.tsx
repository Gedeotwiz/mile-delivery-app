/** @format */

import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import StatisticCard from './statisticCard';

const Home = () => {
  return (
    <Layout style={styles.container}>
      <StatisticCard />
    </Layout>
  );
};
export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
