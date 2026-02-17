import { Delivery as DeliveryType } from '@/types/delivery';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import { DeliveryCard } from '../Shared/DeliveryCard';

export const Delivery = () => {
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

  return (
    <Layout style={styles.container}>
      {deliveries.map((delivery, index) => (
        <DeliveryCard key={index} delivery={delivery} />
      ))}
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    backgroundColor: 'transparent',
    paddingVertical: 10,
  },
});
