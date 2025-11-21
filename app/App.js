import React, { useEffect, useRef, useState } from "react";
import {
  NavigationContainer,
  DefaultTheme,
  useNavigationContainerRef,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  GestureHandlerRootView,
  PanGestureHandler,
  State,
} from "react-native-gesture-handler";
import { Animated, View, Text, StyleSheet, StatusBar } from "react-native";

import { MonitoringScreen } from "./src/screens/MonitoringScreen";
import { ControlScreen } from "./src/screens/ControlScreen";
import { assertConfig } from "./src/services/config";
import { LoginScreen } from "./src/screens/LoginScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { AuthProvider, useAuth } from "./src/context/AuthContext";

const Tab = createBottomTabNavigator();
const TAB_ROUTES = ["Monitoring", "Control"];

enableScreens(true);

function AppInner() {
  const navigationRef = useNavigationContainerRef();
  const { isLoggedIn } = useAuth();

  const translateX = useRef(new Animated.Value(0)).current;

  const [showSplash, setShowSplash] = useState(true);
  const splashOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(splashOpacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        setShowSplash(false);
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: "#f8f9fb",
    },
  };

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = (event) => {
    const { nativeEvent } = event;

    if (
      nativeEvent.state === State.END ||
      nativeEvent.state === State.CANCELLED ||
      nativeEvent.state === State.FAILED
    ) {
      const dx = nativeEvent.translationX;
      const swipeThreshold = 50;

      Animated.timing(translateX, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();

      if (Math.abs(dx) < swipeThreshold) {
        return;
      }

      const currentRoute = navigationRef.getCurrentRoute();
      if (!currentRoute) return;

      const allowedRoutes = isLoggedIn ? TAB_ROUTES : ["Monitoring"];

      const currentIndex = allowedRoutes.findIndex(
        (name) => name === currentRoute.name
      );
      if (currentIndex === -1) return;

      if (dx < 0) {
        const nextIndex = currentIndex + 1;
        if (nextIndex < allowedRoutes.length) {
          navigationRef.navigate(allowedRoutes[nextIndex]);
        }
      } else {
        const prevIndex = currentIndex - 1;
        if (prevIndex >= 0) {
          navigationRef.navigate(allowedRoutes[prevIndex]);
        }
      }
    }
  };

  const animatedStyle = {
    transform: [
      {
        translateX: translateX.interpolate({
          inputRange: [-150, 0, 150],
          outputRange: [-40, 0, 40],
          extrapolate: "clamp",
        }),
      },
    ],
  };

  return (
    <>
      <NavigationContainer ref={navigationRef} theme={theme}>
        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
        >
          <Animated.View
            style={[{ flex: 1 }, animatedStyle]}
            collapsable={false}
          >
            <Tab.Navigator
              screenOptions={({ route }) => ({
                headerShown: true,
                headerTitle: "IOTWatch",
                headerTitleAlign: "center",
                headerTintColor: "#1f2937",
                headerStyle: { backgroundColor: "#f8f9fb" },
                headerTitleStyle: { fontWeight: "600", fontSize: 18 },
                tabBarActiveTintColor: "#2563eb",
                tabBarInactiveTintColor: "#94a3b8",
                tabBarIcon: ({ color, size }) => {
                  let iconName = "analytics";
                  if (route.name === "Control") iconName = "options";
                  if (route.name === "Login") iconName = "log-in-outline";
                  if (route.name === "Profile") iconName = "person-circle-outline";
                  return <Ionicons name={iconName} size={size} color={color} />;
                },
              })}
            >
              <Tab.Screen name="Monitoring" component={MonitoringScreen} />

              {isLoggedIn && (
                <Tab.Screen name="Control" component={ControlScreen} />
              )}

              {isLoggedIn && (
                <Tab.Screen name="Profile" component={ProfileScreen} />
              )}

              {!isLoggedIn && (
                <Tab.Screen name="Login" component={LoginScreen} />
              )}
            </Tab.Navigator>
          </Animated.View>
        </PanGestureHandler>
      </NavigationContainer>

      {showSplash && (
        <Animated.View
          style={[styles.splashContainer, { opacity: splashOpacity }]}
          pointerEvents="auto"
        >
          <StatusBar barStyle="light-content" />
          <View style={styles.splashCard}>
            <Ionicons name="watch" size={64} color="#2563eb" />
            <Text style={styles.splashTitle}>IOTWatch</Text>
            <Text style={styles.splashSubtitle}>
              Monitoring &amp; Control System
            </Text>
          </View>
        </Animated.View>
      )}
    </>
  );
}

export default function App() {
  useEffect(() => {
    assertConfig();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <AppInner />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  splashCard: {
    backgroundColor: "#020617",
    paddingHorizontal: 32,
    paddingVertical: 40,
    borderRadius: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  splashTitle: {
    marginTop: 16,
    fontSize: 28,
    fontWeight: "700",
    color: "#e5e7eb",
  },
  splashSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#9ca3af",
  },
});
