import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";

import Landing from "@/screens/Landing";
import Login from "@/screens/Login";
import SignUp from "@/screens/SignUp";

export type FormStackParamList = {
  Landing: undefined;
  Login: undefined;
  SignUp: undefined;
};

const Stack = createNativeStackNavigator<FormStackParamList>();

const FormStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Landing"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Landing" component={Landing} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
    </Stack.Navigator>
  );
};

export default FormStack;
