import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { EventsScreen } from "../screens/EventsScreen";
import { SavedScreen } from "../screens/SavedScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import type { AppTabParamList } from "./types";

const Tab = createBottomTabNavigator<AppTabParamList>();

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#24205b" },
        headerTintColor: "#fff",
        tabBarActiveTintColor: "#24205b",
        tabBarLabelStyle: { fontWeight: "600" }
      }}
    >
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen name="Saved" component={SavedScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
