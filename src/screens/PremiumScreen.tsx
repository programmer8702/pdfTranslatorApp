import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";


const PACKAGES = [
  {
    id: "basic",
    name: "Basic",
    price: "$4.99 / month",
    icon: "leaf-outline",
    features: [
      "50 PDF translations",
      "Standard speed",
      "Basic support",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: "$9.99 / month",
    icon: "flash-outline",
    features: [
      "200 PDF translations",
      "Fast processing",
      "Priority support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$19.99 / month",
    icon: "rocket-outline",
    features: [
      "Unlimited translations",
      "Ultra-fast speed",
      "24/7 premium support",
    ],
  },
];

export default function PremiumScreen() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Text style={styles.title}>Go Premium</Text>
      <Text style={styles.subtitle}>
        Unlock faster translations and premium features
      </Text>

      {/* Packages */}
      {PACKAGES.map((pkg) => {
        const isSelected = selectedPackage === pkg.id;

        return (
          <TouchableOpacity
            key={pkg.id}
            activeOpacity={0.9}
            style={[
              styles.card,
              isSelected && styles.cardSelected,
            ]}
            onPress={() => setSelectedPackage(pkg.id)}
          >
            {/* Icon */}
            <View
              style={[
                styles.iconWrapper,
                isSelected && styles.iconWrapperSelected,
              ]}
            >
              <Ionicons
                name={pkg.icon as any}
                size={28}
                color={isSelected ? "#FFFFFF" : "#2563EB"}
              />
            </View>

            {/* Package Name */}
            <Text
              style={[
                styles.packageName,
                isSelected && styles.textSelected,
              ]}
            >
              {pkg.name}
            </Text>

            {/* Price */}
            <Text
              style={[
                styles.price,
                isSelected && styles.textSelected,
              ]}
            >
              {pkg.price}
            </Text>

            {/* Features */}
            <View style={styles.features}>
              {pkg.features.map((feature, index) => (
                <View key={index} style={styles.featureRow}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={isSelected ? "#DBEAFE" : "#2563EB"}
                  />
                  <Text
                    style={[
                      styles.featureText,
                      isSelected && styles.textSelected,
                    ]}
                  >
                    {feature}
                  </Text>
                </View>
              ))}
            </View>

            {/* Button */}
            <TouchableOpacity
              style={[
                styles.button,
                isSelected && styles.buttonSelected,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  isSelected && styles.buttonTextSelected,
                ]}
              >
                Continue
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardSelected: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  iconWrapperSelected: {
    backgroundColor: "#1E40AF",
  },
  packageName: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2563EB",
    marginBottom: 14,
  },
  features: {
    marginBottom: 18,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#374151",
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonSelected: {
    backgroundColor: "#FFFFFF",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  buttonTextSelected: {
    color: "#2563EB",
  },
  textSelected: {
    color: "#FFFFFF",
  },
});
