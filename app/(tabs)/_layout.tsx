import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Text as RNText } from 'react-native';
import { useFonts } from 'expo-font';
import { ActivityIndicator } from 'react-native';

/* ✅ CUSTOM TEXT COMPONENT USING CAIRO */
const Text = ({ style, ...props }) => {
  return <RNText {...props} style={[{ fontFamily: 'CairoRegular' }, style]} />;
};

export default function TabsLayout() {
  /* ✅ LOAD FONTS */
  const [fontsLoaded] = useFonts({
    CairoRegular: require('../../assets/fonts/Cairo-Regular.ttf'),
    CairoBold: require('../../assets/fonts/Cairo-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#5c8f5f" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Tabs */}
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#5c8f5f',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            height: 70,
            paddingBottom: 10,
            paddingTop: 5,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontFamily: 'CairoRegular', // ✅ APPLY CAIRO
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'الرئيسية',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="orders"
          options={{
            title: 'طلباتي',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="receipt-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="favorites"
          options={{
            title: 'المفضلة',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="heart-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: 'حسابي',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      {/* Optional Bottom Banner Removed */}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    position: 'absolute',
    bottom: 70,
    left: 16,
    right: 16,
    backgroundColor: '#4E8B5B',
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  totalText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'CairoRegular', // ✅ CAIRO
  },

  actionText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'CairoBold', // ✅ CAIRO BOLD
  },
});