import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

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
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch("https://fraud-detect-xce5.onrender.com/transactions");
        if (!response.ok)
          throw new Error(`HTTP status ${response.status}`);
        const data = await response.json();
        const sorted = data
          .sort(
            (a, b) =>
              new Date(b.created_at || b.date) -
              new Date(a.created_at || a.date)
          )
          .slice(0, 1);
        setTransactions(sorted);
      } catch (error) {
        Alert.alert("Error", "Failed to fetch transactions");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchTransactions();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>Mitchell W.</Text>
          <Ionicons
            name="chevron-forward"
            size={16}
            color="#f66"
            style={{ marginLeft: 6 }}
          />
        </View>
        <View style={styles.iconRow}>
          <Feather name="search" size={22} color="#aaa" style={styles.icon} />
          <Ionicons name="notifications" size={22} color="#aaa" style={styles.icon} />
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <Ionicons name="settings" size={22} color="#aaa"/>
          </TouchableOpacity>
        </View>
      </View>

      {/* Balance */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>TOTAL BALANCE</Text>
        <Text style={styles.balance}>₹33,371.96</Text>
        <Text style={styles.cashback}>💰 ₹39.44 Cashback saved</Text>
        <LinearGradient
          colors={["#ff7f5c", "#ff416d"]}
          style={styles.cardMock}
        >
          <Text style={styles.cardMockText}>•• 9567</Text>
        </LinearGradient>
      </View>

      {/* Info boxes */}
      <View style={styles.infoRow}>
        <View style={styles.infoBox}>
          <Ionicons
            name="document-text"
            size={24}
            color="#ccc"
            style={{ marginBottom: 10 }}
          />
          <Text style={styles.infoTitle}>ALL OPERATIONS</Text>
          <Text style={styles.infoSub}>Expenses in Dec, 2023</Text>
          <Text style={styles.infoAmount}>₹2,186.53</Text>
          <View style={styles.progressRow}>
            <View
              style={[styles.progressBar, { backgroundColor: "#ffd76e", width: "50%" }]}
            />
            <View
              style={[styles.progressBar, { backgroundColor: "#d17fff", width: "30%" }]}
            />
            <View
              style={[styles.progressBar, { backgroundColor: "#f66262", width: "20%" }]}
            />
          </View>
        </View>
        <View style={styles.infoBox}>
          <Ionicons
            name="cart"
            size={24}
            color="#ccc"
            style={{ marginBottom: 10 }}
          />
          <Text style={styles.infoTitle}>CONSUMER LOAN</Text>
          <Text style={[styles.infoAmount, { color: "#f66" }]}>- ₹6,496.00</Text>
          <Text style={styles.nextPayment}>Next payment in 6 days</Text>
        </View>
      </View>

      {/* Quick Transfers */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>QUICK MONEY TRANSFERS</Text>
          <TouchableOpacity>
            <Text style={styles.seeMore}>SEE MORE →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.transferRow}>
          {[10, 11, 12].map((i) => (
            <Image
              key={i}
              source={{
                uri: `https://randomuser.me/api/portraits/men/${i}.jpg`,
              }}
              style={styles.transferAvatar}
            />
          ))}
          <TouchableOpacity style={styles.addTransfer}>
            <Text style={{ color: "#fff", fontSize: 22 }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent transactions */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>RECENT TRANSACTIONS</Text>
          <TouchableOpacity onPress={() => router.push("/transaction-history")}>
            <Text style={styles.seeMore}>VIEW ALL →</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator color="#e05d8d" />
        ) : (
          transactions.slice(0, 5).map((txn, idx) => (
            <View key={idx} style={styles.transactionContainer}>
              <Text style={styles.date}>{txn.created_at
                ? new Date(txn.created_at).toLocaleString()
                : "Date & Time N/A"}</Text>
              <View style={styles.transactionRow}>
                <View style={styles.senderReceiver}>
                  <Text style={styles.title}>{txn.sender}</Text>
                  <Ionicons name="arrow-forward" size={16} color="#bbb" style={{marginHorizontal: 6}} />
                  <Text style={styles.title}>{txn.receiver}</Text>
                  <Text style={styles.location}>{txn.location || ''}</Text>
                </View>
                <View style={styles.arrow}>
                  <Ionicons
                    name={(txn.type || '').toLowerCase() === 'refill' ? 'arrow-down' : 'arrow-up'}
                    size={20}
                    color={(txn.type || '').toLowerCase() === 'refill' ? '#43ba9e' : '#f44336'}
                  />
                </View>
                <View style={styles.flag}>
                  {txn.is_fraud === true || txn.is_fraud === 'true' ?
                    <MaterialIcons name="error" size={20} color="red" /> : <View style={{width: 20}} />}
                </View>
                <View style={styles.amount}>
                  <Text style={[styles.amountText, {color: getAmountColor(txn.risk_level)}]}>
                    {txn.amount && txn.amount.toLocaleString
                      ? `₹${txn.amount.toLocaleString()}`
                      : txn.amount}
                  </Text>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, backgroundColor: '#0f141f'},
  header: {
    flexDirection:'row',
    justifyContent: 'space-between',
    padding: 24,
    alignItems: 'center',
  },
  profileRow: {flexDirection:'row', alignItems:'center'},
  avatar: {width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: {color:'#fff', fontSize:17, fontWeight:'600'},
  iconRow: {flexDirection:'row'},
  icon: {marginHorizontal:8},
  balanceCard: {paddingHorizontal: 24, marginBottom: 20},
  balanceLabel: {color: '#bbb', fontSize: 13},
  balance: {fontSize: 32, fontWeight: 'bold', color: '#fff', marginTop: 4},
  cashback: {color: '#999', fontSize: 14, marginTop: 6},
  cardMock: {
    width: 130,
    height: 80,
    borderRadius: 16,
    justifyContent:'center',
    alignItems: 'center',
    marginTop:14,
  },
  cardMockText: {color:'#fff', fontWeight:'bold'},
  infoRow: {
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:24,
    marginTop:16,
  },
  infoBox: {
    backgroundColor:'#171f32',
    borderRadius: 18,
    padding: 18,
    width:"48%",
  },
  infoTitle: {color:'#eee', fontWeight:'600', marginBottom:10},
  infoSub: {color:'#aaa', fontSize:12},
  infoAmount: {color:'#fff', fontWeight:'700', fontSize: 20, marginTop:4},
  progressRow: {
    flexDirection:'row',
    height: 7,
    borderRadius: 7,
    overflow:'hidden',
    marginTop: 10,
  },
  progressBar: {height: "100%"},
  nextPayment: {
    marginTop: 10,
    fontSize: 13,
    backgroundColor:'#2f473e',
    padding:6,
    borderRadius:10,
    color:'#27fa98',
    fontWeight:'700',
    width: 160,
    textAlign:'center'
  },
  sectionContainer: {
    paddingHorizontal:24,
    marginTop: 14,
    marginBottom:24,
  },
  sectionHeader: {
    flexDirection:'row',
    justifyContent: 'space-between',
    alignItems:'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color:'#eee',
    fontWeight:'700',
    fontSize:20
  },
  seeMore: {
    color:'#fb7ca2',
    fontWeight:'700',
  },
  transferRow: {
    flexDirection:'row',
    gap: 10,
    marginVertical: 10
  },
  transferAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderColor: '#fb7ca2',
    borderWidth: 2,
  },
  addTransfer: {
    width:44,
    height:44,
    borderRadius:22,
    backgroundColor:'#444',
    alignItems:'center',
    justifyContent:'center',
  },
  transactionContainer: {
    marginBottom: 18,
  },
  date: {
    color: '#888',
    fontSize: 11,
    marginLeft: 6,
    marginBottom: 6,
  },
  transactionRow: {
    flexDirection:'row',
    backgroundColor:'#192a41',
    borderRadius:14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems:'center',
  },
  senderReceiver: {
    flex: 2,
  },
  title: {
    color:'#fff',
    fontWeight:'700',
    fontSize: 16,
  },
  location: {
    color:'#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  arrow: {
    width: 30,
    alignItems:'center',
    marginRight: 8,
  },
  flag: {
    width: 30,
    alignItems:'center',
    marginRight: 8,
  },
  amount: {
    width: 90,
    alignItems:'flex-end'
  },
  amountText: {
    fontWeight:'700',
    fontSize: 16,
  }
});
