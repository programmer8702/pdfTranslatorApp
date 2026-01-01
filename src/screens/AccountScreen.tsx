import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { CommonActions, useNavigation } from "@react-navigation/native";


export default function AccountScreen() {
    const navigation = useNavigation();
    const handleLogout = () => {
        // Implement logout functionality here
         navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Auth" }],
      })
    );
    };
    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#FFFFFF" }}>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <Text style={styles.title}>Account</Text>
                    <TouchableOpacity onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={22} color="#2563EB" />
                    </TouchableOpacity>
                </View>
                {/* USER HEADER */}
                <View style={styles.profileCard}>
                    <Image
                        source={{
                            uri: "https://i.pravatar.cc/150?img=12",
                        }}
                        style={styles.avatar}
                    />

                    <View style={{ marginTop: 12, alignItems: "center" }}>
                        <Text style={styles.email}>user@email.com</Text>

                        <View style={styles.badge}>
                            <Ionicons name="checkmark-circle" size={14} color="#FFFFFF" />
                            <Text style={styles.badgeText}>Active Member</Text>
                        </View>
                    </View>
                </View>

                {/* CURRENT PLAN */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Subscription</Text>
                        <TouchableOpacity>
                            <Text style={styles.linkText}>See other plans</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.planRow}>
                        <Ionicons name="rocket-outline" size={22} color="#2563EB" />
                        <View style={{ marginLeft: 12 }}>
                            <Text style={styles.planName}>Professional Plan</Text>
                            <Text style={styles.planMeta}>
                                Expires on Sep 30, 2025 • 18 days left
                            </Text>
                        </View>
                    </View>
                </View>

                {/* USAGE */}
                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Usage</Text>

                    <View style={styles.usageRow}>
                        <Text style={styles.usageLabel}>PDF Translations</Text>
                        <Text style={styles.usageValue}>120 / Unlimited</Text>
                    </View>

                    <View style={styles.progressBar}>
                        <View style={styles.progressFill} />
                    </View>

                    <View style={[styles.usageRow, { marginTop: 12 }]}>
                        <Text style={styles.usageLabel}>Pages Translated</Text>
                        <Text style={styles.usageValue}>1,240 pages</Text>
                    </View>
                </View>

                {/* ACCOUNT ACTIONS */}
                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Account Settings</Text>

                    <TouchableOpacity style={styles.actionRow}>
                        <Ionicons name="person-outline" size={22} color="#2563EB" />
                        <Text style={styles.actionText}>Change Name</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionRow}>
                        <Ionicons name="camera-outline" size={22} color="#2563EB" />
                        <Text style={styles.actionText}>Change Profile Picture</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: "900",
        marginBottom: 10,
    },
    /* Profile */
    profileCard: {
        backgroundColor: "#EFF6FF",
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
        marginBottom: 20,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
    },
    email: {
        fontSize: 16,
        fontWeight: "600",
        marginTop: 6,
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#2563EB",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 8,
    },
    badgeText: {
        color: "#FFFFFF",
        fontSize: 12,
        marginLeft: 4,
        fontWeight: "600",
    },

    /* Sections */
    sectionCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
    },
    linkText: {
        color: "#2563EB",
        fontWeight: "600",
        fontSize: 14,
    },

    /* Plan */
    planRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    planName: {
        fontSize: 16,
        fontWeight: "600",
    },
    planMeta: {
        fontSize: 13,
        color: "#6B7280",
        marginTop: 2,
    },

    /* Usage */
    usageRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 6,
    },
    usageLabel: {
        fontSize: 14,
        color: "#374151",
    },
    usageValue: {
        fontSize: 14,
        fontWeight: "600",
    },
    progressBar: {
        height: 8,
        backgroundColor: "#E5E7EB",
        borderRadius: 4,
        overflow: "hidden",
    },
    progressFill: {
        width: "65%",
        height: "100%",
        backgroundColor: "#2563EB",
    },

    /* Actions */
    actionRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
    },
    actionText: {
        marginLeft: 12,
        fontSize: 15,
        fontWeight: "500",
    },
});
