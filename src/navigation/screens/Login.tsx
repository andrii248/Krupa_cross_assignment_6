import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { BG_COLOR, MUTED_TEXT, PRIMARY_TEXT } from "../../theme/colors";

import AuthInput from "../../components/AuthInput";
import LogoHeader from "../../components/LogoHeader";
import OrDivider from "../../components/OrDivider";
import PrimaryButton from "../../components/PrimaryButton";
import SocialButtonRow from "../../components/SocialButtonRow";
import TextLink from "../../components/TextLink";

// Login screen shown before tabs
export function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigation = useNavigation<any>();

  const handleLogin = () => {
    // After login go to main tab navigator
    navigation.replace("HomeTabs");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topBlock}>
          <LogoHeader />
          <Text style={styles.welcome}>Welcome!</Text>
        </View>

        <View style={styles.formBlock}>
          <AuthInput
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
          />
          <AuthInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <View style={styles.forgotRow}>
            <TextLink
              text="Forgot password?"
              onPress={() => console.log("Forgot password")}
            />
          </View>

          <PrimaryButton title="Login" onPress={handleLogin} />

          <View style={styles.registerRow}>
            <Text style={styles.muted}>Not a member? </Text>
            <TextLink
              text="Register now"
              onPress={() => console.log("Register")}
            />
          </View>
        </View>

        <View style={styles.footerBlock}>
          <OrDivider />
          <SocialButtonRow
            onPressGoogle={() => console.log("Google")}
            onPressApple={() => console.log("Apple")}
            onPressFacebook={() => console.log("Facebook")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  topBlock: {
    alignItems: "center",
    marginTop: 16,
    marginBottom: 16,
  },
  welcome: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 24,
    color: PRIMARY_TEXT,
  },
  formBlock: {
    marginBottom: 8,
  },
  forgotRow: {
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 16,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  muted: {
    color: MUTED_TEXT,
    fontSize: 14,
  },
  footerBlock: {
    marginTop: 4,
    marginBottom: 8,
  },
});
