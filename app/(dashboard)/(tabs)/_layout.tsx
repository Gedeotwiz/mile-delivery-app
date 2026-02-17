import Header from '@/components/Home/Header';
import { Colors } from '@/constants/theme';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Octicons from '@expo/vector-icons/Octicons';
import { Tabs, useRouter } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

const MileDeliveryTabsLayout = () => {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={() => {
        return {
          sceneContainerStyle: {
            backgroundColor: Colors.Black,
          },
          tabBarActiveTintColor: Colors.FThreeb,
          tabBarInactiveTintColor: Colors.White,
          tabBarStyle: {
            backgroundColor: Colors.Primary,
            height: 70,
            paddingBottom: 8,
            paddingTop: 8,
            borderTopLeftRadius: 40,
            overflow: 'hidden',
          },
          tabBarItemStyle: {
            paddingVertical: 0,
          },
          tabBarLabelStyle: {
            marginBottom: 0,
          },
        };
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShadowVisible: false,
          header: () => (
            <Header title="Welcom Back John!!!" subTitle="Ready to deliver" />
          ),
          tabBarIcon: ({ focused }): React.JSX.Element => (
            <Octicons
              name="home"
              size={25}
              color={focused ? Colors.FThreeb : Colors.White}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ? Colors.FThreeb : Colors.White,
                fontSize: 12,
              }}
            >
              Home
            </Text>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="packages"
        options={{
          headerShadowVisible: false,
          header: () => (
            <Header title="Deliveries" subTitle="Manage all your deliveries" />
          ),
          tabBarIcon: ({ focused }) => (
            <Octicons
              name="package"
              size={25}
              color={focused ? Colors.FThreeb : Colors.White}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ? Colors.FThreeb : Colors.White,
                fontSize: 12,
              }}
            >
              Packages
            </Text>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="alerts"
        options={{
          headerShadowVisible: false,
          header: () => <Header title="Notifications" />,
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="notifications-none"
              size={24}
              color={focused ? Colors.FThreeb : Colors.White}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ? Colors.FThreeb : Colors.White,
                fontSize: 12,
              }}
            >
              Alerts
            </Text>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="profile"
        options={{
          headerShadowVisible: false,
          header: () => <Header title="Rider Profile" />,
          tabBarIcon: ({ focused }) => (
            <FontAwesome6
              name="user-circle"
              size={24}
              color={focused ? Colors.FThreeb : Colors.White}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                color: focused ? Colors.FThreeb : Colors.White,
                fontSize: 12,
              }}
            >
              Profile
            </Text>
          ),
        }}
      ></Tabs.Screen>
    </Tabs>
  );
};

export default MileDeliveryTabsLayout;
