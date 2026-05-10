import { Feather } from "@expo/vector-icons"
import { Link,useRouter } from "expo-router"
import React,{ useState } from "react"
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function SignUp() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const isError = passwordConfirm.length > 0 && password !== passwordConfirm

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button Section */}
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Feather
                name="chevron-left"
                size={24}
                color="#374151"
              />
            </Pressable>
          </View>

          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <View style={styles.logoPillVertical} />
            <View style={styles.logoMiddleRow}>
              <View style={styles.logoPillHorizontal} />
              <View style={styles.logoPillHorizontal} />
            </View>
            <View style={styles.logoPillVertical} />
          </View>

          {/* Header Section */}
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Sign Up For Free</Text>
            <Text style={styles.headerSubtitle}>
              Sign up in 1 minute for free!
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "email" && styles.inputWrapperFocused,
              ]}
            >
              <Feather
                name="mail"
                size={20}
                color="#1F2937"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your email..."
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
              />
            </View>

            <Text style={styles.inputLabel}>Password</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "password" && styles.inputWrapperFocused,
                isError && styles.inputWrapperError,
              ]}
            >
              <Feather
                name="lock"
                size={20}
                color="#1F2937"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your password..."
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Feather
                  name={showPassword ? "eye" : "eye-off"}
                  size={20}
                  color="#9CA3AF"
                />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>Password Confirmation</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "passwordConfirm" &&
                  styles.inputWrapperFocused,
              ]}
            >
              <Feather
                name="lock"
                size={20}
                color="#1F2937"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your password..."
                placeholderTextColor="#9CA3AF"
                value={passwordConfirm}
                onChangeText={setPasswordConfirm}
                secureTextEntry={!showPasswordConfirm}
                onFocus={() => setFocusedField("passwordConfirm")}
                onBlur={() => setFocusedField(null)}
              />
              <Pressable
                onPress={() => setShowPasswordConfirm(!showPasswordConfirm)}
                style={styles.eyeIcon}
              >
                <Feather
                  name={showPasswordConfirm ? "eye" : "eye-off"}
                  size={20}
                  color="#9CA3AF"
                />
              </Pressable>
            </View>

            {/* Error Banner */}
            {isError && (
              <View style={styles.errorBannerContainer}>
                <Feather
                  name="alert-triangle"
                  size={18}
                  color="#EF4444"
                />
                <Text style={styles.errorBannerText}>
                  ERROR: Password do not match!
                </Text>
              </View>
            )}
          </View>

          {/* Primary Action Button */}
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Sign Up</Text>
            <Feather
              name="arrow-right"
              size={20}
              color="#FFF"
              style={styles.buttonIcon}
            />
          </Pressable>

          {/* Footer Actions */}
          <View style={styles.footerContainer}>
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Link
                href="/"
                asChild
              >
                <Pressable>
                  <Text style={styles.linkText}>Sign In.</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",
  },
  headerRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: -20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  formContainer: {
    width: "100%",
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 2,
    borderColor: "transparent",
  },
  inputWrapperError: {
    borderColor: "#FCA5A5", // Soft red border for the error block
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1F2937",
  },
  eyeIcon: {
    padding: 4,
  },
  errorBannerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEE2E2",
    borderRadius: 16,
    height: 48,
    borderWidth: 1,
    borderColor: "#FCA5A5",
    paddingHorizontal: 16,
    marginTop: -8, // slight offset up, as the inputs have 20 marginBottom
    marginBottom: 16,
  },
  errorBannerText: {
    color: "#B91C1C",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 8,
  },
  primaryButton: {
    width: "100%",
    backgroundColor: "#85CC17",
    borderRadius: 16,
    height: 60,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#85CC17",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonIcon: {
    marginLeft: 8,
  },
  footerContainer: {
    alignItems: "center",
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#4B5563",
  },
  linkText: {
    color: "#85CC17",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
})
