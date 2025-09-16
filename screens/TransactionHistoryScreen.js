
import React, { useState, useContext, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import Toast from 'react-native-toast-message';
import { useRouter, useFocusEffect } from "expo-router";
import { ThemeContext } from "../context/ThemeContext";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

function getColorByRisk(risk) {
  switch ((risk || "").toLowerCase()) {
    case "high": return "#f66";
    case "mid": case "medium": return "#ffec59";
    case "low": return "#6be589";
    default: return "#fff";
  }
}

export default function TransactionHistoryScreen() {
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { colors } = useContext(ThemeContext);

  useFocusEffect(
    useCallback(() => {
      async function fetchTransactions() {
        setLoading(true);
        try {
          const resp = await fetch(`${BASE_URL}/transactions`);
          if (!resp.ok) throw new Error(`HTTP status ${resp.status}`);
          const data = await resp.json();
          setTransactions(data);
        } catch (err) {
          Toast.show({ type: "error", text1: "❌ Server Error" });
          console.error("Fetch error:", err);
        } finally {
          setLoading(false);
        }
      }
      fetchTransactions();
    }, [])
  );

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 20, paddingTop: 10 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
    headerTitle: { color: colors.text, fontSize: 18, fontWeight: "600" },
    balanceCard: {
      borderRadius: 20,
      padding: 24,
      justifyContent: 'space-between',
      height: 180,
      marginBottom: 20,
    },
    cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 14 },
    balance: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
    cardVisa: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 18, fontWeight: 'bold', alignSelf: 'flex-end' },
    dateSelector: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
    monthLabel: { color: colors.subtext, fontWeight: "500" },
    tabRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 14, gap: 8 },
    tabButton: { backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14 },
    tabText: { color: colors.text, fontSize: 13 },
    transactionBlock: { marginBottom: 6 },
    dateText: { color: "#888", fontSize: 11, paddingLeft: 6, marginBottom: 6 },
    transactionCard: { flexDirection: "row", backgroundColor: colors.card, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 14, alignItems: "center" },
    senderReceiverColumn: { flex: 1, marginRight: 10 },
    transactionDetails: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
    arrowColumn: { width: 32, alignItems: 'center' },
    fraudColumn: { width: 32, alignItems: "center" },
    amountColumn: { width: 80, alignItems: "flex-end" },
    transactionTitle: { color: colors.text, fontSize: 16, fontWeight: "600", marginRight: 6 },
    transactionSubtitle: { color: colors.subtext, fontSize: 12, marginTop: 3 },
    transactionAmount: { fontWeight: "700", fontSize: 16 },
  });

  if (loading) {
    return <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background }}><ActivityIndicator size="large" color="#e05d8d" /></View>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="chevron-back" size={24} color={colors.text} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Statistics</Text>
        <View style={{ width: 24 }} />
      </View>

      <LinearGradient colors={['#43ba9e', '#6be589']} style={styles.balanceCard}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardLabel}>CARD BALANCE</Text>
          <Text style={styles.cardLabel}>•• 9567</Text>
        </View>
        <Text style={styles.balance}>₹33,370.96</Text>
        <Text style={styles.cardVisa}>VISA</Text>
      </LinearGradient>

      <View style={styles.dateSelector}>
        <Text style={styles.monthLabel}>DECEMBER, 2023</Text>
        <Feather name="chevron-right" size={16} color={colors.subtext} />
      </View>

      <View style={styles.tabRow}>
        {["All", "Expenses", "Income", "Money transfers"].map(label => <TouchableOpacity key={label} style={styles.tabButton}><Text style={styles.tabText}>{label}</Text></TouchableOpacity>)}
      </View>

      {transactions.map((txn, idx) => (
        <View key={idx} style={styles.transactionBlock}>
          <Text style={styles.dateText}>{txn.created_at ? new Date(txn.created_at).toLocaleString() : txn.date || "Date & Time N/A"}</Text>
          <View style={styles.transactionCard}>
            <View style={styles.senderReceiverColumn}>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{txn.sender}</Text>
                <Ionicons name="arrow-forward" size={16} color={colors.subtext} style={{ marginHorizontal: 6 }} />
                <Text style={styles.transactionTitle}>{txn.receiver}</Text>
              </View>
              <Text style={styles.transactionSubtitle}>{txn.location || ""}</Text>
            </View>
            <View style={styles.arrowColumn}>
              <Ionicons name={txn.type && txn.type.toLowerCase() === "refill" ? "arrow-down" : "arrow-up"} size={22} color={txn.type && txn.type.toLowerCase() === "refill" ? "#43ba9e" : "#f44336"} />
            </View>
            <View style={styles.fraudColumn}>
              {txn.is_fraud === true || txn.is_fraud === "true" ? <MaterialIcons name="error" size={24} color="#cc0000" /> : <View style={{ width: 24 }} />}
            </View>
            <View style={styles.amountColumn}>
              <Text style={[styles.transactionAmount, { color: getColorByRisk(txn.risk_level) }]}>{typeof txn.amount === "number" ? `₹${txn.amount.toLocaleString()}` : txn.amount}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
