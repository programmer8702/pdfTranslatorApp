import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

type TabType = "login" | "register";

interface AuthTabsProps {
  onChange?: (tab: TabType) => void;
}

const AuthTabs: React.FC<AuthTabsProps> = ({ onChange }) => {
  const [activeTab, setActiveTab] = useState<TabType>("login");

  const handlePress = (tab: TabType) => {
    LayoutAnimation.easeInEaseOut();
    setActiveTab(tab);
    onChange?.(tab);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.tab,
          activeTab === "login" && styles.activeTab,
        ]}
        onPress={() => handlePress("login")}
      >
        <Text
          style={[
            styles.text,
            activeTab === "login" && styles.activeText,
          ]}
        >
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.tab,
          activeTab === "register" && styles.activeTab,
        ]}
        onPress={() => handlePress("register")}
      >
        <Text
          style={[
            styles.text,
            activeTab === "register" && styles.activeText,
          ]}
        >
          Register
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AuthTabs;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#e8e8e8ff",
    borderRadius: 30,
    padding: 0,
    width: "100%",
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderColor: "#007bff",
    borderWidth: 2,
  },
  text: {
    fontSize: 16,
    color: "#9CA3AF",
    fontWeight: "900",
  },
  activeText: {
    color: "#181818ff", // blue like image
    fontWeight: "900",
  },
});
