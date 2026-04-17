import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { icons } from "../../constants";

const TabIcon = ({ icon, focused }: { icon: any; focused: boolean }) => (
  <View
    style={{
      alignItems: "center",
      justifyContent: "center",
      width: 48,
      height: 48,
    }}
  >
    <Image
      source={icon}
      style={{
        width: 22,
        height: 22,
        tintColor: focused ? "#FF4500" : "#9B9B9B",
      }}
      resizeMode="contain"
    />
    {focused && (
      <View
        style={{
          width: 4,
          height: 4,
          borderRadius: 2,
          backgroundColor: "#FF4500",
          marginTop: 3,
        }}
      />
    )}
  </View>
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#F0F0F0",
          height: 64,
          paddingBottom: 8,
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.home} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.search} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.bag} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.person} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
