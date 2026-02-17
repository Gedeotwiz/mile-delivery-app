/** @format */

import { Colors } from '@/constants/theme';
import { Layout } from '@ui-kitten/components';
import { ScrollView, StyleSheet } from 'react-native';
import { Delivery } from './Delivery';
import { Ratting } from './Rating';
import StatisticCard from './statisticCard';

const Home = () => {
  return (
    <Layout style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <StatisticCard />
        <Ratting />
        <Delivery />
      </ScrollView>
    </Layout>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ThreeZero,
  },
  scrollContainer: {
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
});
