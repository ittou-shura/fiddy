import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import Toast from 'react-native-toast-message';
// import { BASE_URL} from '@env';
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

// Helper for color based on risk level
function getColorByRisk(risk) {
  switch ((risk || "").toLowerCase()) {
    case "high":
      return "#f66"; // red
    case "mid":
    case "medium":
      return "#ffec59"; // yellow
    case "low":
      return "#6be589"; // green
    default:
      return "#fff"; // white
  }
}

export default function TransactionHistoryScreen() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const resp = await fetch(
          `${BASE_URL}/transactions`
        );
        if (!resp.ok) throw new Error(`HTTP status ${resp.status}`);
        const data = await resp.json();
        setTransactions(data);
      } catch (err) {
        Toast.show({type: "error", text1: "❌ Server Error"});
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#e05d8d"
        style={{ flex: 1, justifyContent: "center" }}
      />
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Statistics</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Card Balance */}
      <View style={styles.cardHeader}>
        <Text style={styles.cardLabel}>CARD BALANCE</Text>
        <Text style={styles.cardBalance}>₹33,370.96</Text>
        <Text style={styles.cardNumber}>•• 9567</Text>
      </View>

      {/* Date Selection */}
      <View style={styles.dateSelector}>
        <Text style={styles.monthLabel}>DECEMBER, 2023</Text>
        <Feather name="chevron-right" size={16} color="#888" />
      </View>

      {/* Tabs placeholder */}
      <View style={styles.tabRow}>
        {["All", "Expenses", "Income", "Money transfers"].map((label) => (
          <TouchableOpacity key={label} style={styles.tabButton}>
            <Text style={styles.tabText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Transactions */}
      {transactions.map((txn, idx) => (
        <View key={idx} style={styles.transactionBlock}>
          {/* Date/Time with margin */}
          <Text style={styles.dateText}>
            {txn.created_at
              ? new Date(txn.created_at).toLocaleString()
              : txn.date || "Date & Time N/A"}
          </Text>

          <View style={styles.transactionCard}>
            <View style={styles.senderReceiverColumn}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.transactionTitle}>{txn.sender}</Text>
                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="#bbb"
                  style={{ marginHorizontal: 6 }}
                />
                <Text style={styles.transactionTitle}>{txn.receiver}</Text>
              </View>
              <Text style={styles.transactionSubtitle}>
                {txn.location || ""}
              </Text>
            </View>

            <View style={styles.arrowColumn}>
              <Ionicons
                name={
                  txn.type && txn.type.toLowerCase() === "refill"
                    ? "arrow-down"
                    : "arrow-up"
                }
                size={22}
                color={
                  txn.type && txn.type.toLowerCase() === "refill"
                    ? "#43ba9e"
                    : "#f44336"
                }
              />
            </View>

            <View style={styles.fraudColumn}>
              {txn.is_fraud === true || txn.is_fraud === "true" ? (
                <MaterialIcons name="error" size={24} color="#cc0000" />
              ) : (
                <View style={{ width: 24 }} />
              )}
            </View>

            <View style={styles.amountColumn}>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: getColorByRisk(txn.risk_level) },
                ]}
              >
                {typeof txn.amount === "number"
                  ? `₹${txn.amount.toLocaleString()}`
                  : txn.amount}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f14",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  cardHeader: {
    backgroundColor: "#1a1a2a",
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
  },
  cardLabel: { color: "#bbb", fontSize: 12 },
  cardBalance: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  cardNumber: { color: "#bbb", fontSize: 13 },
  dateSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  monthLabel: { color: "#bbb", fontWeight: "500" },
  tabRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 14,
    gap: 8,
  },
  tabButton: {
    backgroundColor: "#22222e",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  tabText: { color: "#fff", fontSize: 13 },
  transactionBlock: {
    marginBottom: 6,
  },
  dateText: {
    color: "#888",
    fontSize: 11,
    paddingLeft: 6,
    marginBottom: 6,
  },
  transactionCard: {
    flexDirection: "row",
    backgroundColor: "#1c1c2e",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    alignItems: "center",
  },
 senderReceiverColumn: {
  flex: 2,
  paddingRight: 6, // Slightly reduce right padding to bring arrow closer
},
arrowColumn: {
  width: 32,
  marginLeft: 4,   // Reduced left margin to shift arrow closer to sender-receiver
  marginRight: 12, // Keep some right margin for spacing before exclamation
  alignItems: 'center',
},
  fraudColumn: {
    width: 32,
    marginHorizontal: 8,
    alignItems: "center",
  },
  amountColumn: {
    width: 80,
    marginLeft: 4,
    alignItems: "flex-end",
  },
  transactionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  transactionSubtitle: {
    color: "#bbb",
    fontSize: 12,
    marginTop: 3,
  },
  transactionAmount: {
    fontWeight: "700",
    fontSize: 16,
  },
});
