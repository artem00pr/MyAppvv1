import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { signIn } from "../../lib/appwrite";

export default function SignIn() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!form.email || !form.password) {
      return Alert.alert("Error", "Please fill in all fields");
    }
    setIsLoading(true);
    try {
      await signIn(form.email, form.password);
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text
        style={{
          fontFamily: "Quicksand-Bold",
          fontSize: 26,
          color: "#1C1C1E",
          marginBottom: 4,
        }}
      >
        Welcome Back 👋
      </Text>
      <Text
        style={{
          fontFamily: "Quicksand-Regular",
          fontSize: 14,
          color: "#9B9B9B",
          marginBottom: 24,
        }}
      >
        Sign in to your account
      </Text>

      <CustomInput
        label="Email"
        placeholder="Enter your email"
        value={form.email}
        onChangeText={(text) => setForm({ ...form, email: text })}
        keyboardType="email-address"
      />
      <CustomInput
        label="Password"
        placeholder="Enter your password"
        value={form.password}
        onChangeText={(text) => setForm({ ...form, password: text })}
        secureTextEntry={true}
      />

      <CustomButton
        title="Sign In"
        onPress={handleSignIn}
        isLoading={isLoading}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 20,
          gap: 8,
        }}
      >
        <Text
          style={{
            fontFamily: "Quicksand-Regular",
            fontSize: 14,
            color: "#9B9B9B",
          }}
        >
          Don't have an account?
        </Text>
        <Link href="/(auth)/sign-up">
          <Text
            style={{
              fontFamily: "Quicksand-Bold",
              fontSize: 14,
              color: "#FF4500",
            }}
          >
            Sign Up
          </Text>
        </Link>
      </View>
    </ScrollView>
  );
}
