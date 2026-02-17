import { Delivery as DeliveryType } from '@/types/delivery';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import { DeliveryCard } from '../Shared/DeliveryCard';

interface Props {
  deliveries: DeliveryType[];
}

export const SelectedDeliveries = ({ deliveries }: Props) => {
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
    flexDirection: 'column',
    gap: 10,
    backgroundColor: 'transparent',
  },
});
