import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FormStackParamList } from "@/navigation/FormStack";
import { Button } from "react-native-paper";

type Props = {
  navigation: NativeStackNavigationProp<FormStackParamList, "Landing">;
};

const Landing = ({ navigation }: Props) => {
  return (
    <View style={styles.root}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>React Native Notes</Text>
        <Text style={styles.subtitle}>
          Save your thoughts, ideas, and tasks securely in the cloud.
        </Text>
      </View>

      <View style={styles.actionContainer}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Login")}
          style={styles.button}
          labelStyle={styles.buttonLabel}
          buttonColor="#e99547"
          textColor="#fcfcfc"
        >
          Login
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.navigate("SignUp")}
          style={styles.buttonOutline}
          labelStyle={styles.buttonLabelOutline}
          textColor="#e99547"
        >
          Sign Up
        </Button>
      </View>
    </View>
  );
};

export default Landing;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fcfcfc",
    padding: 30,
    justifyContent: "space-between",
  },
  headerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#1c2227",
    textAlign: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  actionContainer: {
    marginBottom: 50,
  },
  button: {
    marginBottom: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonOutline: {
    paddingVertical: 6,
    borderColor: "#e99547",
    borderWidth: 2,
    borderRadius: 8,
  },
  buttonLabelOutline: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
