import { Colors } from '@/constants/theme';
import { Delivery } from '@/types/delivery';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Feather from '@expo/vector-icons/Feather';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import Text from './Text';

export const DeliveryCard = ({ delivery }: { delivery: Delivery }) => {
  const getStatusStyle = (status: Delivery['status']) => {
    switch (status) {
      case 'Pending':
        return { backgroundColor: Colors.FourEight, color: Colors.FThreeb };
      case 'Completed':
        return { backgroundColor: Colors.Zero, color: Colors.ZeroSix };
      case 'Failed':
        return { backgroundColor: Colors.NineOne, color: Colors.FThreeFive };
      default:
        return { backgroundColor: Colors.NineOne, color: Colors.White };
    }
  };

  const statusStyle = getStatusStyle(delivery.status);
  const noContactInfo = !delivery.location && !delivery.number;
  const hasContactInfo = delivery.location && delivery.number;

  return (
    <Layout style={styles.container}>
      <Layout style={styles.header}>
        <Layout
          style={[
            styles.flex,
            { flexDirection: noContactInfo ? 'column' : 'row' },
          ]}
        >
          <Layout style={styles.leftSection}>
            <Text style={styles.title}>{delivery.title}</Text>
            <Text style={styles.subText}>{delivery.date}</Text>
          </Layout>

          {delivery.status === 'Pending' && (
            <Layout style={styles.urgent}>
              <Text style={styles.urgentText}>Urgent</Text>
            </Layout>
          )}
        </Layout>
        <Layout
          style={[
            styles.statusContainer,
            { backgroundColor: statusStyle.backgroundColor },
          ]}
        >
          <Text style={[styles.status, { color: statusStyle.color }]}>
            {delivery.status}
          </Text>
        </Layout>
      </Layout>
      {hasContactInfo && (
        <Layout style={styles.body}>
          <Layout style={styles.flex}>
            <EvilIcons name="location" size={20} color={Colors.White} />
            <Text style={styles.subText}>{delivery.location}</Text>
          </Layout>

          <Layout style={styles.flex}>
            <Feather name="phone" size={18} color={Colors.White} />
            <Text style={styles.subText}>{delivery.number}</Text>
          </Layout>
        </Layout>
      )}
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Black,
    borderColor: Colors.DNine,
    borderWidth: 1,
    padding: 12,
    height: 122,
    borderRadius: 8,
    gap: 16,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  leftSection: {
    backgroundColor: 'transparent',
    gap: 4,
  },
  body: {
    gap: 6,
    backgroundColor: 'transparent',
  },
  flex: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: 'transparent',
  },
  urgent: {
    paddingHorizontal: 6,
    height: 23,
    width: 50,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: Colors.NineOne,
  },
  urgentText: {
    fontSize: 11,
    color: Colors.FThreeFive,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.White,
  },
  subText: {
    fontSize: 12,
    color: Colors.DNine,
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.White,
  },
  statusContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    backgroundColor: Colors.NineOne,
    height: 23,
  },
});
