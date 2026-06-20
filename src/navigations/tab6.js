import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Login
import LoginPage from '../screen/Member/Login'; //Login


const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  //home
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={LoginPage}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
