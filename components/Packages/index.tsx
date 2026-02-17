import { Colors } from '@/constants/theme';
import { Delivery as DeliveryType } from '@/types/delivery';
import { Layout } from '@ui-kitten/components';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SelectedDeliveries } from './SelectedDelivery';
import { TopTabs } from './TopTabs';

export const Packages = () => {
  const [selectedTab, setSelectedTab] = useState<
    'All' | 'Pending' | 'Completed' | 'Failed'
  >('All');

  const deliveries: DeliveryType[] = [
    {
      title: 'Jean Munyarwanda',
      date: 'EP-2024-001234',
      location: 'Kigali, Gasabo',
      status: 'Pending',
      number: '+250792234567',
    },
    {
      title: 'Paul Niyizerako',
      date: 'EP-2024-001234',
      location: 'Kigali, Nyarugenge',
      status: 'Completed',
      number: '+250792234567',
    },
    {
      title: 'Paul Niyizerako',
      date: 'EP-2024-001234',
      location: 'Kigali, Nyarugenge',
      status: 'Failed',
      number: '+250792234567',
    },
  ];

  const filteredDeliveries =
    selectedTab === 'All'
      ? deliveries
      : deliveries.filter((d) => d.status === selectedTab);

  return (
    <Layout style={styles.container}>
      <TopTabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      <SelectedDeliveries deliveries={filteredDeliveries} />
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
