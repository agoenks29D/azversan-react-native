import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigatorScreenParams} from '@react-navigation/native';
import BottomTabNavigator from './bottom-tab.stack';
import UserStack, {UserStackParams} from './user.stack';

export type AppStackParams = {
  HomeBottomStack: undefined;
  UserStack: NavigatorScreenParams<UserStackParams>;
};

const Stack = createNativeStackNavigator<AppStackParams>();

export default function AppStack() {
  return (
    <Stack.Navigator
      initialRouteName="HomeBottomStack"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="HomeBottomStack" component={BottomTabNavigator} />
      <Stack.Screen name="UserStack" component={UserStack} />
    </Stack.Navigator>
  );
}
