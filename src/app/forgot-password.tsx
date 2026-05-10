import { Feather } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import React,{ useState } from "react"
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    Pressable,
    View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function ForgotPassword() {
  const router = useRouter()
  const [selectedMethod, setSelectedMethod] = useState("")

  const methods = [
    {
      id: "email",
      icon: "mail",
      title: "Email Address",
      subtitle: "Send via email address securely.",
    },
    {
      id: "2fa",
      icon: "smartphone",
      title: "2 Factor Authentication",
      subtitle: "Send via 2FA securely.",
    },
    {
      id: "google",
      icon: "lock",
      title: "Google Authenticator",
      subtitle: "Send via authenticator securely.",
    },
  ]

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Background Watermark */}
      <Feather
        name="lock"
        size={300}
        color="#D1D5DB"
        style={styles.watermark}
      />

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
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

          <View style={styles.titleContainer}>
            <Text style={styles.headerTitle}>Forgot Password</Text>
            <Text style={styles.headerSubtitle}>
              Select which methods you'd like to reset.
            </Text>
          </View>

          {/* Methods Section */}
          <View style={styles.methodsContainer}>
            {methods.map((method) => {
              const isSelected = selectedMethod === method.id

              return (
                <Pressable
                  key={method.id}
                  style={[
                    styles.methodCard,
                    isSelected && styles.methodCardSelected,
                  ]}
                  onPress={() => setSelectedMethod(method.id)}
                  
                >
                  <View
                    style={[
                      styles.iconCircle,
                      isSelected && styles.iconCircleSelected,
                    ]}
                  >
                    <Feather
                      name={method.icon as any}
                      size={20}
                      color={isSelected ? "#85CC17" : "#4B5563"}
                    />
                  </View>
                  <View style={styles.methodTextContainer}>
                    <Text style={styles.methodTitle}>{method.title}</Text>
                    <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
                  </View>
                </Pressable>
              )
            })}
          </View>

          {/* Primary Action Button */}
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Reset Password</Text>
            <Feather
              name="arrow-right"
              size={20}
              color="#FFF"
              style={styles.buttonIcon}
            />
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    position: "relative",
  },
  watermark: {
    position: "absolute",
    bottom: -60,
    left: -40,
    opacity: 0.15,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  titleContainer: {
    marginBottom: 32,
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
  methodsContainer: {
    width: "100%",
    marginBottom: 40,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 2,
    borderColor: "transparent",
  },
  methodCardSelected: {
    borderColor: "#85CC17",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  iconCircleSelected: {
    backgroundColor: "#E7F5D1",
  },
  methodTextContainer: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 4,
  },
  methodSubtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
  primaryButton: {
    width: "100%",
    backgroundColor: "#85CC17",
    borderRadius: 16,
    height: 60,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#85CC17",
    shadowOffset: { width: 0, height: 4 },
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
})
