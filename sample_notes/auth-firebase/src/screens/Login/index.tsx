import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form/";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FormStackParamList } from "@/navigation/FormStack";
import { Button, ActivityIndicator } from "react-native-paper";
import axios from "axios";

import Input from "@/components/Input";
import { AuthContext } from "@/context/AuthContext";

interface LoginFields {
  email: string;
  password: string;
}

type Props = {
  navigation: NativeStackNavigationProp<FormStackParamList, "Login">;
};

const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

const Login = ({ navigation }: Props) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFields>();
  const authCtx = useContext(AuthContext);
  const [isLogging, setIsLogging] = useState(false);

  const loginHandler = async (credentials: LoginFields) => {
    setIsLogging(true);
    try{
      const response = await axios.post(`${API_URL}/login`, {
        email: credentials.email,
        password: credentials.password
      });
      const token = response.data.token;
      authCtx.authenticate(token);
    }
    catch(error: any){
      const showAlert = (title: string, message: string) => {
        if (Platform.OS === 'web') {
          window.alert(`${title}\n\n${message}`);
        } else {
          Alert.alert(title, message);
        }
      };

      const errorMessage = error.response?.data?.error || error.message || "Failed to Login. Please try again later.";
      showAlert("Login Error", errorMessage);
    }
    setIsLogging(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={styles.root}>
        <Text style={styles.screenTitle}>Login</Text>

        <Input
          control={control}
          name="email"
          textInputConfig={{
            label: "Email",
            placeholder: "Type your email",
            keyboardType: "email-address",
          }}
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          }}
        />

        <Input
          control={control}
          name="password"
          textInputConfig={{
            label: "Password",
            placeholder: "Type your password",
            secureTextEntry: true,
          }}
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must have at least 8 characters",
            },
          }}
        />

        <Button
          mode="contained"
          onPress={handleSubmit(loginHandler)}
          labelStyle={{ fontSize: 16 }}
          style={{ width: 120, marginVertical: 8 }}
          buttonColor="#e99547"
          textColor="#fcfcfc"
        >
          {!isLogging ? "Login" : (<ActivityIndicator color="#fff" />)}
        </Button>

        <Button
          mode="text"
          onPress={() => navigation.replace("SignUp")}
          textColor="#e99547"
        >
          Don't have an account? Sign up
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fcfcfc",
    padding: 38,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 14,
    color: "#1c2227",
  },
});
