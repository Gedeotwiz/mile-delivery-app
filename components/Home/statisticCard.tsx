/** @format */

import { Colors } from '@/constants/theme';
import Feather from '@expo/vector-icons/Feather';
import Octicons from '@expo/vector-icons/Octicons';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import Text from '../Shared/Text';

const StatisticCard = () => {
  const items = [
    {
      title: 'Assigned',
      number: 20,
      icon: <Octicons name="person-add" size={16} color={Colors.White} />,
    },
    {
      title: 'Completed',
      number: 18,
      icon: (
        <Octicons
          name="tracked-by-closed-completed"
          size={16}
          color={Colors.White}
        />
      ),
    },
    {
      title: 'Pending',
      number: 2,
      icon: <Feather name="more-horizontal" size={12} color={Colors.White} />,
    },
  ];

  return (
    <Layout style={styles.container}>
      {items.map((item, index) => (
        <Layout key={index} style={styles.subContainer}>
          <Layout style={styles.flex}>
            <Text style={styles.title}>{item.title}</Text>

            <Layout
              style={[
                styles.iconWrapper,
                index === items.length - 1 && styles.lastIcon,
              ]}
            >
              {item.icon}
            </Layout>
          </Layout>

          <Text style={styles.number}>{item.number}</Text>
        </Layout>
      ))}
    </Layout>
  );
};

export default StatisticCard;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },

  subContainer: {
    backgroundColor: Colors.Primary,
    borderColor: Colors.FourSeven,
    borderWidth: 2,
    flex: 1,
    padding: 5,
    borderRadius: 5,
    gap: 5,
  },

  flex: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconWrapper: {
    backgroundColor: 'transparent',
  },

  lastIcon: {
    position: 'absolute',
    right: 0,
    top: 16,
    borderWidth: 2,
    borderColor: Colors.White,
    padding: 2,
    borderRadius: '50%',
  },

  title: {
    color: Colors.White,
    fontSize: 14,
  },

  number: {
    color: Colors.White,
    fontWeight: 'bold',
    fontSize: 24,
  },
});
