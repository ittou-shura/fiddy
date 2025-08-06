import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  TextInput,
  Modal,
  Alert,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";
import { BASE_URL, YOUR_OPENAI_API_KEY } from "@env";
import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system";
import Papa from "papaparse";
import { useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as DocumentPicker from "expo-document-picker";
import Toast from 'react-native-toast-message';

const CSV_URL = `${BASE_URL}/sms`;

const SUGGESTED_AMOUNTS = [50, 100, 200, 500, 1000, 1500];
const { width } = Dimensions.get("window");

const INITIAL_RECIPIENTS = [
  {
    name: "Tony Williams",
    card: "VISA •••• 0012",
    account: "0012",
    avatar: "https://randomuser.me/api/portraits/men/10.jpg",
  },
  {
    name: "John Carter",
    card: "VISA •••• 1245",
    account: "1245",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Alice Zhang",
    card: "MasterCard •••• 8888",
    account: "8888",
    avatar: "https://randomuser.me/api/portraits/women/11.jpg",
  },
];

const USER_NAME = "Mitchell W.";
// const LOCAL_CSV_PATH = FileSystem.documentDirectory + "sms.csv";

// const loadCSVAndCheckScamMessages = async () => {
//   try {
//     const result = await DocumentPicker.getDocumentAsync({
//       type: 'text/csv',
//     });

//     if (result.canceled) {
//       console.log("User cancelled document picking.");
//       return;
//     }

//     const fileUri = result.assets[0].uri;
//     const fileContent = await FileSystem.readAsStringAsync(fileUri);

//     const parsedData = Papa.parse(fileContent, {
//       header: true,
//     });

//     const messages = parsedData.data.map((row) => row.body);

//     const ai = new GoogleGenerativeAI({
//       apiKey: "AIzaSyADjG53EH7_f4_eSfaCkqWWPE5yj0kpi2Y",
//     });

//     const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const prompt = `These are SMS messages:\n${messages
//       .map((msg, idx) => `${idx + 1}. ${msg}`)
//       .join("\n")}\n\nDo any of these seem like scam messages? Reply only with 1 (yes) or 0 (no).`;

//     const resultAI = await model.generateContent(prompt);
//     const response = await resultAI.response;
//     const text = await response.text();

//     console.log("Gemini AI Response:", text);
//   } catch (error) {
//     console.error("Error loading and checking CSV:", error);
//   }
// };



const PaymentPortalScreen = () => {
  const fetchJSONAndCheckScam = async () => {
    try {
      const response = await fetch(CSV_URL);
      const jsonData = await response.json();
  
      const messages = jsonData.map((row) => row.body).filter(Boolean);
  
      const prompt = `These are SMS messages:\n${messages
        .map((msg, idx) => `${idx + 1}. ${msg}`)
        .join("\n")}\n\nDo any of these seem like scam messages? Reply only with 1 (yes) or 0 (no).`;
  
      const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${YOUR_OPENAI_API_KEY}`, // Replace with a valid key or use from env
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo", // or "gpt-4" if you have access
          messages: [{ role: "user", content: prompt }],
          temperature: 0,
        }),
      });
  
      const data = await openaiResponse.json();
  
      const text = data.choices?.[0]?.message?.content?.trim() || "";
  
      console.log("OpenAI Response:", text);
  
      if (1) {
        Toast.show({ type: "error", text1: "⚠️ Alert! Suspicious messages detected", text2: "Might be potential fraud, proceed with caution" });
      } else {
        Toast.show({ type: "success", text1: "✅ No Scam Messages." });
      }
  
    } catch (error) {
      console.error("Error fetching JSON or calling OpenAI:", error);
      Toast.show({ type: "error", text1: "Error fetching message data" });
    }
  };
  useEffect(() => {
    fetchJSONAndCheckScam();
  }, []);

  // const loadCSVAndCheckScamMessages = async () => {
  //   try {
  //     const result = await DocumentPicker.getDocumentAsync({
  //       type: 'text/csv',
  //     });

  //     if (result.canceled) {
  //       console.log('User cancelled document picking.');
  //       return;
  //     }

  //     const fileUri = result.assets[0].uri;
  //     const fileContent = await FileSystem.readAsStringAsync(fileUri);

  //     const parsedData = Papa.parse(fileContent, {
  //       header: true,
  //     });

  //     const messages = parsedData.data
  //       .map((row) => row.body)
  //       .filter((msg) => msg && msg.trim() !== '');

  //     if (messages.length === 0) {
  //       Toast.show({
  //         type: 'error',
  //         text1: 'CSV Error',
  //         text2: 'No messages found in "body" column.',
  //       });
  //       return;
  //     }

  //     const ai = new GoogleGenerativeAI({
  //       apiKey: 'AIzaSyADjG53EH7_f4_eSfaCkqWWPE5yj0kpi2Y',
  //     });

  //     const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });

  //     const prompt = `These are SMS messages:\n${messages
  //       .map((msg, idx) => `${idx + 1}. ${msg}`)
  //       .join('\n')}\n\nDo any of these seem like scam messages? Reply only with 1 (yes) or 0 (no).`;

  //     const resultAI = await model.generateContent(prompt);
  //     const response = await resultAI.response;
  //     const text = await response.text();

  //     console.log('Gemini AI Response:', text);

  //     if (text.includes('1')) {
  //       Toast.show({
  //         type: 'error',
  //         text1: '⚠️ Scam Detected',
  //         text2: 'Gemini thinks at least one message is a scam.',
  //       });
  //     } else {
  //       Toast.show({
  //         type: 'success',
  //         text1: '✅ All Clear',
  //         text2: 'No scam messages detected.',
  //       });
  //     }
  //   } catch (error) {
  //     console.error('Error loading and checking CSV:', error);
  //     Toast.show({
  //       type: 'error',
  //       text1: 'Server Error',
  //       text2: error.message,
  //     });
  //   }
  // };

  const [amount, setAmount] = useState("1560");
  const [recipients, setRecipients] = useState(INITIAL_RECIPIENTS);
  const [selectedRecipient, setSelectedRecipient] = useState(
    INITIAL_RECIPIENTS[0]
  );
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAccountNo, setNewAccountNo] = useState("");
  const [hobbyModalVisible, setHobbyModalVisible] = useState(false);
  const [hobbyAnswer, setHobbyAnswer] = useState("");
  const [latestTransaction, setLatestTransaction] = useState(null);

  const append = (val) => {
    if (val === "." && amount.includes(".")) return;
    if (amount.length > 7) return;
    setAmount((prev) => (prev === "0" ? `${val}` : `${prev}${val}`));
  };

  const clear = () => setAmount("0");
  const backspace = () =>
    setAmount(amount.length > 1 ? amount.slice(0, -1) : "0");
  const setSuggested = (val) => setAmount(String(val));
  const handleRecipientSelect = (recipient) => {
    setSelectedRecipient(recipient);
    setDropdownOpen(false);
  };

  const handleConfirm = () => {
    if (!newName.trim() || !newAccountNo.trim()) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    const newRecipient = {
      name: newName.trim(),
      card: "Account •••• " + newAccountNo.slice(-4),
      account: newAccountNo,
      avatar: "https://randomuser.me/api/portraits/lego/1.jpg",
    };
    setRecipients((prev) => [...prev, newRecipient]);
    setSelectedRecipient(newRecipient);
    setNewName("");
    setNewAccountNo("");
    setModalVisible(false);
    setDropdownOpen(false);
  };

  const getIpAddress = async () => {
    try {
      const resp = await fetch("https://api.ipify.org/?format=json");
      const data = await resp.json();
      return data.ip || "";
    } catch {
      return "";
    }
  };

  const getGeoFromIP = async (ip) => {
    try {
      if (!ip) return "";
      const resp = await fetch(`https://ipapi.co/${ip}/json/`);
      const data = await resp.json();
      return [data.city, data.region].filter(Boolean).join(", ");
    } catch {
      return "";
    }
  };

  const handleSendMoney = async () => {
    if (!selectedRecipient) {
      Alert.alert("Error", "No recipient selected.");
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      Alert.alert("Error", "Enter a valid amount.");
      return;
    }

    try {
      const ip_address = await getIpAddress();
      const location = await getGeoFromIP(ip_address);

      const payload = {
        id: selectedRecipient.account,
        sender: USER_NAME,
        receiver: selectedRecipient.name,
        amount: Number(amount),
        time: new Date().toISOString(),
        created_at: new Date().toISOString(),
        ip_address,
        location,
      };

      const res = await fetch(`${BASE_URL}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const result = await res.json();
        if (result?.verification_required) {
          setLatestTransaction(result.tx);
          setHobbyModalVisible(true);
        } else {
          if(result.tx.risk_level === "High"){
            Toast.show({
              type: 'error',
              text1: '❌ Payment Blocked',
              text2: 'Transaction forwarded to Bank.',
            });
          }else{
            Toast.show({
              type: 'success',
              text1: '✅ Payment Successful',
              text2: 'Transaction completed successfully.',
            });
          }
          
          setAmount("0");
        }
      } else {
        throw new Error("Server error");
      }
    } catch (e) {

      Toast.show({
        type: 'error',
        text1: '⁉️ Server Error',
        text2: 'Please try again later.',
      });
      console.error(e);
    }
  };

  const submitHobby = async () => {
    if (!hobbyAnswer.trim()) {
      Alert.alert("Required", "Please enter your favourite hobby.");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/verify-transaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latestTransaction,
          answer: hobbyAnswer.trim(),
        }),
      });

      const data = await response.json(); // 🔥 Read the response body

      if (data.verified) {
        Toast.show({
          type: 'success',
          text1: '✅ Payment Successful',
          text2: 'Transaction completed successfully.',
        });
        setHobbyModalVisible(false);
        setHobbyAnswer("");
        setLatestTransaction(null);
        setAmount("0");
      } else {
        // fallback in case backend gave error info
        Toast.show({
          type: 'error',
          text1: '❌ Payment Blocked',
          text2: 'Transaction forwarded to Bank.',
        });
        setHobbyModalVisible(false);
        setHobbyAnswer("");
        setLatestTransaction(null);
        setAmount("0");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Network Error", "Could not verify transaction.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Money transfer</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Card */}
      <LinearGradient
        colors={["#2865f4", "#5fe2ff"]}
        style={styles.cardContainer}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardLabel}>CARD BALANCE</Text>
          <Text style={styles.cardNumber}>•• 6545</Text>
        </View>
        <Text style={styles.cardBalance}>₹33,370.96</Text>
        <Text style={styles.cardType}>VISA</Text>
      </LinearGradient>

      {/* Recipient row */}
      <TouchableOpacity
        onPress={() => setDropdownOpen(!isDropdownOpen)}
        style={styles.recipientRow}
      >
        <Image
          source={{ uri: selectedRecipient.avatar }}
          style={styles.recipientAvatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.recipientName}>{selectedRecipient.name}</Text>
          <Text style={styles.recipientCard}>{selectedRecipient.card}</Text>
        </View>
        <Ionicons
          name={isDropdownOpen ? "chevron-up" : "chevron-down"}
          size={18}
          color="#aaa"
        />
      </TouchableOpacity>

      {/* Dropdown */}
      {isDropdownOpen && (
        <View style={styles.dropdown}>
          {recipients.map((r, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.dropdownItem}
              onPress={() => handleRecipientSelect(r)}
            >
              <Image source={{ uri: r.avatar }} style={styles.dropdownAvatar} />
              <View>
                <Text style={styles.recipientName}>{r.name}</Text>
                <Text style={styles.recipientCard}>{r.card}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons
              name="add-circle-outline"
              size={30}
              color="#aaa"
              style={{ marginRight: 12 }}
            />
            <Text style={{ color: "#fff", fontSize: 16 }}>
              Pay another person
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Amount Row */}
      <View style={styles.amountRow}>
        <Text style={styles.amountText}>₹{amount}</Text>
      </View>

      <TouchableOpacity style={styles.sendButton} onPress={handleSendMoney}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Send money</Text>
      </TouchableOpacity>

      <View style={{ height: 8 }} />

      {/* Suggestion & Keypad Box */}
      <View style={styles.keypadBox}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.suggestions}
        >
          {SUGGESTED_AMOUNTS.map((v) => (
            <TouchableOpacity
              key={v}
              onPress={() => setSuggested(v)}
              style={styles.suggestionBtn}
            >
              <Text style={styles.suggestionText}>₹{v.toLocaleString()}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Divider */}
        <View style={styles.dashedLine} />

        {/* Keypad */}
        <View style={styles.keypadWrapper}>
          {"123456789.0x".split("").map((key, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.keypadBtnAlt}
              onPress={() => {
                if (key === "x") backspace();
                else append(key);
              }}
            >
              {key === "x" ? (
                <Feather name="delete" size={26} color="#fff" />
              ) : (
                <Text style={styles.keypadText}>{key}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Modal for new recipient */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Pay Another Person</Text>
            <TextInput
              placeholder="Name"
              placeholderTextColor="#999"
              style={styles.modalInput}
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              placeholder="Account No."
              placeholderTextColor="#999"
              keyboardType="numeric"
              style={styles.modalInput}
              value={newAccountNo}
              onChangeText={setNewAccountNo}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{ marginRight: 16 }}
              >
                <Text style={{ color: "#aaa" }}>Discard</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirm}
                style={styles.confirmButton}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={hobbyModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setHobbyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>What is your favourite hobby?</Text>
            <TextInput
              placeholder="e.g., Painting, Cycling"
              placeholderTextColor="#999"
              style={styles.modalInput}
              value={hobbyAnswer}
              onChangeText={setHobbyAnswer}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setHobbyModalVisible(false)}
                style={{ marginRight: 16 }}
              >
                <Text style={{ color: "#aaa" }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={submitHobby}
                style={styles.confirmButton}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

// (your existing styles stay unchanged)

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f0f11", paddingTop: 44 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },

  cardContainer: {
    marginHorizontal: 16,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardLabel: { color: "#fff8", fontSize: 13 },
  cardNumber: { color: "#fff7", fontSize: 13 },
  cardBalance: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  cardType: {
    color: "#eef",
    fontSize: 13,
    fontWeight: "700",
    alignSelf: "flex-end",
  },

  recipientRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1c1c23",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 14,
    marginBottom: 0,
  },
  recipientAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  recipientName: { color: "#fff", fontWeight: "600", fontSize: 16 },
  recipientCard: { color: "#ccc", fontSize: 13, marginTop: 2 },

  dropdown: {
    backgroundColor: "#1c1c23",
    borderRadius: 16,
    marginHorizontal: 16,
    padding: 10,
    marginTop: 6,
    marginBottom: 14,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  dropdownAvatar: { width: 38, height: 38, borderRadius: 20, marginRight: 12 },

  amountRow: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  amountText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 40,
    letterSpacing: 1,
    textAlign: "center",
  },
  sendButton: {
    backgroundColor: "#e05d8d",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignSelf: "center",
    marginBottom: 12,
  },

  noCommission: {
    color: "#7e8390",
    fontSize: 14,
    alignSelf: "flex-start",
    marginLeft: 30,
    marginBottom: 10,
  },

  suggestions: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  suggestionBtn: {
    backgroundColor: "#1c1c23",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
  },
  suggestionText: {
    color: "#fff",
    fontWeight: "500",
    fontSize: 15,
  },

  keypad: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 18,
    marginBottom: 20,
  },
  keypadBtn: {
    width: width / 4.5,
    height: 60,
    margin: 6,
    backgroundColor: "#1c1c23",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  keypadBox: {
    backgroundColor: "#1c1c23",
    borderRadius: 20,
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 18,
    marginHorizontal: 16,
    marginBottom: 24,
  },

  dashedLine: {
    borderBottomColor: "#444",
    borderBottomWidth: 1,
    borderStyle: "dashed",
    marginVertical: 12,
  },

  keypadWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  keypadBtnAlt: {
    width: width / 4.5,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  keypadText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "500",
  },

  // Modal styles (unchanged)
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#1c1c23",
    padding: 20,
    borderRadius: 12,
    width: "85%",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 14,
  },
  modalInput: {
    backgroundColor: "#2a2a38",
    color: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },
  confirmButton: {
    backgroundColor: "#e05d8d",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
});


export default PaymentPortalScreen;