import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { SafeAreaView } from "react-native-safe-area-context";

interface HistoryItem {
    id: string;
    name: string;
    size: string;
    date: string;
}

const MOCK_HISTORY: HistoryItem[] = [
    {
        id: "1",
        name: "Employment_Contract.pdf",
        size: "1.8 MB",
        date: "Sep 14, 2025 • 10:32 AM",
    },
    {
        id: "2",
        name: "Invoice_September.pdf",
        size: "620 KB",
        date: "Sep 12, 2025 • 04:18 PM",
    },
    {
        id: "3",
        name: "Business_Proposal.pdf",
        size: "3.1 MB",
        date: "Sep 10, 2025 • 01:45 PM",
    },
];


export default function HomeScreen() {
    const pickDocument = async () => {
        await DocumentPicker.getDocumentAsync({
            type: "application/pdf",
        });
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Good Morning 👋</Text>
                    <Text style={styles.tagline}>Ready to translate</Text>
                </View>

                <Image
                    source={{ uri: "https://i.pravatar.cc/150" }}
                    style={styles.avatar}
                />
            </View>

            {/* Upload Area */}
            <View style={styles.uploadBox}>
                <Ionicons name="cloud-upload-outline" size={48} color="#FFF" />
                <Text style={styles.uploadText}>Upload your PDF</Text>

                <TouchableOpacity style={styles.button} onPress={pickDocument}>
                    <Text style={styles.buttonText}>Select Document</Text>
                </TouchableOpacity>
            </View>

            {/* Recent Files */}
            <Text style={styles.sectionTitle}>Recent Files</Text>

            {MOCK_HISTORY.map(history => (
                <View key={history.id} style={styles.card}>
                    <View style={styles.itemLeft}>
                        <Ionicons name="document-text-outline" size={24} color="#eb2525ff" />
                        <View style={styles.textContainer}>
                            <Text style={styles.fileName} numberOfLines={1}>
                                {history.name}
                            </Text>
                            <Text style={styles.fileMeta}>
                                {history.size} • {history.date}
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity>
                        <Ionicons
                            name="arrow-forward"
                            size={18}
                            color="#9CA3AF"
                        />
                    </TouchableOpacity>
                </View>
            ))}

        </ScrollView>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#ffffffff",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    greeting: {
        fontSize: 25,
        fontWeight: "bold",
    },
    tagline: {
        color: "#6B7280",
        marginTop: 4,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    uploadBox: {
        backgroundColor: "#2466f4ff",
        padding: 24,
        borderRadius: 16,
        alignItems: "center",
        marginBottom: 24,
        width: '70%',
        marginHorizontal: '15%',
        height: 250,
        justifyContent: "center",
    },
    uploadText: {
        color: "#FFF",
        marginVertical: 12,
    },
    button: {
        backgroundColor: "#FFF",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 50,
    },
    buttonText: {
        color: "#1E40AF",
        fontWeight: "600",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 12,
    },
    file: {
        paddingVertical: 8,
    },
    card: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        marginBottom: 10,
        padding: 10,
        borderRadius: 10
    },
    itemLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    textContainer: {
        marginLeft: 12,
        flex: 1,
    },
    fileName: {
        fontSize: 16,
        fontWeight: "600",
    },
    fileMeta: {
        fontSize: 13,
        color: "#9CA3AF",
        marginTop: 4,
    },
});
