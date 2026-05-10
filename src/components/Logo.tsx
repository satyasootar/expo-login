import React from "react"
import { View } from "react-native"

export default function Logo() {
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        // Scaled container to avoid taking up 120x120 actual layout space
        width: 60,
        height: 60,
      }}
    >
      <View
        style={{
          width: 120,
          height: 120,
          position: "relative",
          transform: [{ scale: 0.45 }],
        }}
      >
        {/* Top */}
        <View
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: [{ translateX: -15 }],
            width: 30,
            height: 50,
            backgroundColor: "#85CC17",
            borderRadius: 20,
          }}
        />

        {/* Bottom */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: [{ translateX: -15 }],
            width: 30,
            height: 50,
            backgroundColor: "#85CC17",
            borderRadius: 20,
          }}
        />

        {/* Left */}
        <View
          style={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: [{ translateY: -15 }],
            width: 50,
            height: 30,
            backgroundColor: "#85CC17",
            borderRadius: 20,
          }}
        />

        {/* Right */}
        <View
          style={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: [{ translateY: -15 }],
            width: 50,
            height: 30,
            backgroundColor: "#85CC17",
            borderRadius: 20,
          }}
        />
      </View>
    </View>
  )
}
