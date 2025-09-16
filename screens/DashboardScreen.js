
import React, { useState, useContext, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Dimensions
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import { ThemeContext } from "../context/ThemeContext";

const { width } = Dimensions.get('window');

function getAmountColor(risk) {
  switch ((risk || "").toLowerCase()) {
    case "high":
      return "#f66";
    case "mid":
    case "medium":
      return "#ffec59";
    case "low":
      return "#6be589";
    default:
      return "#fff";
  }
}

export default function DashboardScreen() {
  const { colors } = useContext(ThemeContext);
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("https://fraud-detect-xce5.onrender.com/transactions");
      if (!response.ok) throw new Error(`HTTP status ${response.status}`);
      const data = await response.json();
      const sorted = data
        .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
        .slice(0, 5);
      setTransactions(sorted);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch transactions");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    fetchTransactions();
  }, [fetchTransactions]));

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, paddingTop: 10 },
    header: { flexDirection: 'row', justifyContent: 'space-between', padding: 24, alignItems: 'center' },
    profileRow: { flexDirection: 'row', alignItems: 'center' },
    avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
    userName: { color: colors.text, fontSize: 17, fontWeight: '600' },
    iconRow: { flexDirection: 'row' },
    icon: { marginHorizontal: 8 },
    balanceCardContainer: { paddingHorizontal: 24, marginBottom: 20 },
    balanceCard: {
      borderRadius: 20,
      padding: 24,
      justifyContent: 'space-between',
      height: 180,
    },
    cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardLabel: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 14 },
    balance: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginTop: 4 },
    cardVisa: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 18, fontWeight: 'bold', alignSelf: 'flex-end' },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginTop: 16 },
    infoBox: { backgroundColor: colors.primary, borderRadius: 18, padding: 18, width: "48%" },
    infoTitle: { color: colors.text, fontWeight: '600', marginBottom: 10 },
    infoSub: { color: colors.subtext, fontSize: 12 },
    infoAmount: { color: colors.text, fontWeight: '700', fontSize: 20, marginTop: 4 },
    progressRow: { flexDirection: 'row', height: 7, borderRadius: 7, overflow: 'hidden', marginTop: 10 },
    progressBar: { height: "100%" },
    nextPayment: {
      marginTop: 10,
      fontSize: 13,
      backgroundColor: '#2f473e',
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 10,
      color: '#27fa98',
      fontWeight: '700',
      textAlign: 'center',
      alignSelf: 'flex-start',
    },
    sectionContainer: { paddingHorizontal: 24, marginTop: 14, marginBottom: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    sectionTitle: { color: colors.text, fontWeight: '700', fontSize: 20 },
    seeMore: { color: '#fb7ca2', fontWeight: '700' },
    transferRow: { flexDirection: 'row', gap: 10, marginVertical: 10 },
    transferAvatar: { width: 44, height: 44, borderRadius: 22, borderColor: '#fb7ca2', borderWidth: 2 },
    addTransfer: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#444', alignItems: 'center', justifyContent: 'center' },
    transactionContainer: { marginBottom: 18 },
    date: { color: '#888', fontSize: 11, marginLeft: 6, marginBottom: 6 },
    transactionRow: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
    senderReceiver: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    title: { color: colors.text, fontWeight: '700', fontSize: 16 },
    location: { color: colors.subtext, fontSize: 12, marginTop: 2 },
    arrow: { width: 30, alignItems: 'center', marginRight: 8 },
    flag: { width: 30, alignItems: 'center', marginRight: 8 },
    amount: { width: 90, alignItems: 'flex-end' },
    amountText: { fontWeight: '700', fontSize: 16 },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <Image source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }} style={styles.avatar} />
          <Text style={styles.userName}>Mitchell W.</Text>
          <Ionicons name="chevron-forward" size={16} color="#f66" style={{ marginLeft: 6 }} />
        </View>
        <View style={styles.iconRow}>
          <Feather name="search" size={22} color={colors.subtext} style={styles.icon} />
          <Ionicons name="notifications" size={22} color={colors.subtext} style={styles.icon} />
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <Ionicons name="settings" size={22} color={colors.subtext} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCardContainer}>
        <LinearGradient colors={['#ff7f5c', '#ff416d']} style={styles.balanceCard}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardLabel}>TOTAL BALANCE</Text>
            <Text style={styles.cardLabel}>•• 9567</Text>
          </View>
          <Text style={styles.balance}>₹33,371.96</Text>
          <Text style={styles.cardVisa}>VISA</Text>
        </LinearGradient>
      </View>

      {/* Info boxes */}
      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Ionicons name="document-text" size={24} color={colors.subtext} style={{ marginBottom: 10 }} />
          <Text style={styles.infoTitle}>ALL OPERATIONS</Text>
          <Text style={styles.infoSub}>Expenses in Dec, 2023</Text>
          <Text style={styles.infoAmount}>₹2,186.53</Text>
          <View style={styles.progressRow}>
            <View style={[styles.progressBar, { backgroundColor: "#ffd76e", width: "50%" }]} />
            <View style={[styles.progressBar, { backgroundColor: "#d17fff", width: "30%" }]} />
            <View style={[styles.progressBar, { backgroundColor: "#f66262", width: "20%" }]} />
          </View>
        </View>
        <View style={styles.infoBox}>
          <Ionicons name="cart" size={24} color={colors.subtext} style={{ marginBottom: 10 }} />
          <Text style={styles.infoTitle}>CONSUMER LOAN</Text>
          <Text style={[styles.infoAmount, { color: "#f66" }]}>- ₹6,496.00</Text>
          <Text style={styles.nextPayment}>Next payment in 6 days</Text>
        </View>
      </View>

      {/* Quick Transfers */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>QUICK MONEY TRANSFERS</Text>
          <TouchableOpacity><Text style={styles.seeMore}>SEE MORE →</Text></TouchableOpacity>
        </View>
        <View style={styles.transferRow}>
          {[10, 11, 12].map(i => <Image key={i} source={{ uri: `https://randomuser.me/api/portraits/men/${i}.jpg` }} style={styles.transferAvatar} />)}
          <TouchableOpacity style={styles.addTransfer}><Text style={{ color: colors.text, fontSize: 22 }}>+</Text></TouchableOpacity>
        </View>
      </View>

      {/* Recent transactions */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>RECENT TRANSACTIONS</Text>
          <TouchableOpacity onPress={() => router.push("/transaction-history")}><Text style={styles.seeMore}>VIEW ALL →</Text></TouchableOpacity>
        </View>
        {loading ? <ActivityIndicator color="#e05d8d" /> : transactions.map((txn, idx) => (
          <View key={idx} style={styles.transactionContainer}>
            <Text style={styles.date}>{txn.created_at ? new Date(txn.created_at).toLocaleString() : "Date & Time N/A"}</Text>
            <View style={styles.transactionRow}>
              <View style={{ flex: 1 }}>
                <View style={styles.senderReceiver}>
                  <Text style={styles.title}>{txn.sender}</Text>
                  <Ionicons name="arrow-forward" size={16} color={colors.subtext} style={{ marginHorizontal: 6 }} />
                  <Text style={styles.title}>{txn.receiver}</Text>
                </View>
                <Text style={styles.location}>{txn.location || ''}</Text>
              </View>
              <View style={styles.arrow}>
                <Ionicons name={(txn.type || '').toLowerCase() === 'refill' ? 'arrow-down' : 'arrow-up'} size={20} color={(txn.type || '').toLowerCase() === 'refill' ? '#43ba9e' : '#f44336'} />
              </View>
              <View style={styles.flag}>
                {txn.is_fraud === true || txn.is_fraud === 'true' ? <MaterialIcons name="error" size={20} color="red" /> : <View style={{ width: 20 }} />}
              </View>
              <View style={styles.amount}>
                <Text style={[styles.amountText, { color: getAmountColor(txn.risk_level) }]}>{txn.amount && txn.amount.toLocaleString ? `₹${txn.amount.toLocaleString()}` : txn.amount}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
