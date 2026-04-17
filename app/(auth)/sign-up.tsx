import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { createUser } from "../../lib/appwrite";

export default function SignUp() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!form.name || !form.email || !form.password) {
      return Alert.alert("Error", "Please fill in all fields");
    }
    setIsLoading(true);
    try {
      await createUser(form.email, form.password, form.name);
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
        Create Account 🍔
      </Text>
      <Text
        style={{
          fontFamily: "Quicksand-Regular",
          fontSize: 14,
          color: "#9B9B9B",
          marginBottom: 24,
        }}
      >
        Sign up to get started
      </Text>

      <CustomInput
        label="Name"
        placeholder="Enter your name"
        value={form.name}
        onChangeText={(text) => setForm({ ...form, name: text })}
      />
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
        title="Sign Up"
        onPress={handleSignUp}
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
          Already have an account?
        </Text>
        <Link href="/(auth)/sign-in">
          <Text
            style={{
              fontFamily: "Quicksand-Bold",
              fontSize: 14,
              color: "#FF4500",
            }}
          >
            Sign In
          </Text>
        </Link>
      </View>
    </ScrollView>
  );
}
