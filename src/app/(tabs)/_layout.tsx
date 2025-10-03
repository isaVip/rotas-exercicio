import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import React from 'react';

const COLORS = {
  headerBackground: '#0081a7',
  headerTitle: '#fdfcdc',
  tabBarBackground: '#fdfcdc',
  tabBarActive: '#0081a7',
  tabBarInactive: '#777777',
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.headerBackground },
        headerTintColor: COLORS.headerTitle,
        tabBarStyle: {
          backgroundColor: COLORS.tabBarBackground,
          height: 60,
          paddingBottom: 5,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: COLORS.tabBarActive,
        tabBarInactiveTintColor: COLORS.tabBarInactive,
      }}
    >

      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarLabel: "Início",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="livros"
        options={{
          title: "Livros",
          tabBarLabel: "Livros",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="menu-book" color={color} size={size} />
          ),
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="receita/[nome]"
        options={{
          href: null,
          headerShown: false,
        }}
      />

    </Tabs>
  );
}