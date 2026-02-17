import { Colors } from '@/constants/theme';
import { Layout } from '@ui-kitten/components';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Text from '../Shared/Text';

interface Props {
  selectedTab: 'All' | 'Pending' | 'Completed' | 'Failed';
  setSelectedTab: (tab: 'All' | 'Pending' | 'Completed' | 'Failed') => void;
}

export const TopTabs = ({ selectedTab, setSelectedTab }: Props) => {
  const Tabs = ['All', 'Pending', 'Completed', 'Failed'] as const;

  return (
    <>
      <Layout style={styles.container}>
        {Tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectedTab(tab)}
            style={[
              styles.subContainer,
              selectedTab === tab && styles.selectedTab,
            ]}
          >
            <Text
              style={[
                styles.text,
                selectedTab === tab && { color: Colors.White },
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </Layout>
      <Layout style={styles.line} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Black,
    padding: 10,
    borderColor: Colors.DNine,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subContainer: {
    backgroundColor: 'transparent',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  selectedTab: {
    backgroundColor: Colors.Primary,
  },
  text: {
    color: Colors.White,
    fontWeight: 'bold',
  },
  line: {
    borderBottomWidth: 1,
    borderColor: Colors.FourSeven,
    marginVertical: 16,
  },
});
