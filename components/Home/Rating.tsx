import { Colors } from '@/constants/theme';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import Text from '../Shared/Text';

export const Ratting = () => {
  const items = [
    {
      title: 'Overall Rating',
      icon: (
        <MaterialCommunityIcons
          name="bookmark-remove"
          size={20}
          color={Colors.FThreeb}
        />
      ),
      stars: [
        <FontAwesome key="1" name="star" size={12} color={Colors.FThreeb} />,
        <FontAwesome key="2" name="star" size={12} color={Colors.FThreeb} />,
        <FontAwesome key="3" name="star" size={12} color={Colors.FThreeb} />,
        <FontAwesome key="4" name="star" size={12} color={Colors.FThreeb} />,
        <Feather key="5" name="star" size={12} color={Colors.White} />,
      ],
      number: '4.8',
      desc: 'Out of 5.0',
    },
    {
      title: 'Ranking',
      icon: <Feather name="activity" size={20} color={Colors.FThreeb} />,
      number: '#12',
      desc: 'Out of 250 riders',
    },
  ];

  return (
    <>
      <Layout style={styles.container}>
        {items.map((item, index) => (
          <Layout key={index} style={styles.subContainer}>
            <Layout style={styles.flex}>
              <Text style={styles.title}>{item.title}</Text>
              {item.icon}
            </Layout>

            <Layout style={styles.content}>
              <Text style={styles.number}>{item.number}</Text>
              {item.stars && (
                <Layout style={styles.starsContainer}>{item.stars}</Layout>
              )}
            </Layout>

            <Text style={styles.desc}>{item.desc}</Text>
          </Layout>
        ))}
      </Layout>
      <Layout style={styles.line} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },

  subContainer: {
    backgroundColor: Colors.Black,
    borderColor: Colors.FThreeb,
    borderWidth: 1,
    flex: 1,
    padding: 10,
    borderRadius: 8,
    gap: 5,
  },

  flex: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  content: {
    backgroundColor: 'transparent',
    gap: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },

  starsContainer: {
    flexDirection: 'row',
    paddingTop: 5,
    gap: 4,
    backgroundColor: 'transparent',
  },

  title: {
    color: Colors.White,
    fontSize: 14,
  },

  number: {
    color: Colors.FThreeb,
    fontSize: 24,
    fontWeight: 'bold',
  },

  desc: {
    color: Colors.DNine,
    fontSize: 12,
  },
  line: {
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderColor: Colors.FourSeven,
    margin: 5,
  },
});
