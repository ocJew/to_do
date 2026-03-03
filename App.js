import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as NavigationBar from 'expo-navigation-bar';
import { Colors } from './constants/Colors';

import HomeScreen from './screens/HomeScreen';
import RoomScreen from './screens/RoomScreen';
import CalendarScreen from './screens/CalendarScreen';

const Stack = createStackNavigator();

export default function App() {
  const [rooms, setRooms] = useState([]);
  const theme = useColorScheme() ?? 'light';
  const isDarkMode = theme === 'dark';
  const colors = Colors[theme];

  // Ajusta a barra inferior do Android conforme o tema
  useEffect(() => {
    if (StatusBar.currentHeight) { // Simple check for Android
      const setBarStyle = async () => {
        await NavigationBar.setVisibilityAsync('visible');
        await NavigationBar.setBackgroundColorAsync(colors.background, false);
        await NavigationBar.setButtonStyleAsync(isDarkMode ? 'light' : 'dark');
      };
      setBarStyle();
    }
  }, [theme, colors.background, isDarkMode]);

  const customTheme = {
    ...(isDarkMode ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDarkMode ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer theme={customTheme}>
        <Stack.Navigator
          screenOptions={{
            headerTitleAlign: 'center',
            headerTintColor: colors.text,
            headerStyle: {
              backgroundColor: colors.background,
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
            },
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
            },
            headerBackTitleVisible: false,
          }}
        >
          <Stack.Screen
            name="Rooms"
            options={{ title: 'Lelinho' }}
          >
            {(props) => <HomeScreen {...props} rooms={rooms} setRooms={setRooms} />}
          </Stack.Screen>

          <Stack.Screen
            name="Room"
            options={({ route }) => ({
              title: route.params.roomName,
            })}
          >
            {(props) => <RoomScreen {...props} rooms={rooms} setRooms={setRooms} />}
          </Stack.Screen>

          <Stack.Screen
            name="Calendar"
            options={{ title: 'Histórico' }}
          >
            {(props) => <CalendarScreen {...props} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

