import { Drawer } from "expo-router/drawer";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";

export default function DrawerLayout() {
  return (

    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: "#1976D2" },
        headerTintColor: "#fff",
        drawerActiveTintColor: "#fff",
        drawerActiveBackgroundColor: "#2196F3",
        drawerInactiveTintColor: "#1976D2",
        drawerLabelStyle: { fontSize: 16 },
      }}
    >
      <Drawer.Screen
        name="doces"
        options={{
          title: "Livros de Receitas",
          drawerLabel: "Livros Doces",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="cake" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="salgados"
        options={{
          title: "Livros de Receitas",
          drawerLabel: "Livros Salgados",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="local-pizza" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="index"
        options={{
          title: "Início",
          drawerLabel: "Início",
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />

    </Drawer>
  );
}