import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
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

export default function HistoryScreen() {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    return MOCK_HISTORY.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemLeft}>
        <Ionicons name="document-text-outline" size={24} color="#eb2525ff" />
        <View style={styles.textContainer}>
          <Text style={styles.fileName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.fileMeta}>
            {item.size} • {item.date}
          </Text>
        </View>
      </View>

      <TouchableOpacity>
        <Ionicons
          name="ellipsis-vertical"
          size={18}
          color="#9CA3AF"
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.title}>History</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" />
        <TextInput
          placeholder="Search documents"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* History List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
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
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 20,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 15,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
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
