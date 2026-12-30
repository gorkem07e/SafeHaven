import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { addDoc, collection } from 'firebase/firestore';
import { db } from "@/firebaseConfig";
import { getAuth } from "firebase/auth";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AddDeviceScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [deviceName, setDeviceName] = useState("");
  const [wristbandID, setWristbandID] = useState("");

  const handleSubmit = async () => {
    if (!deviceName || !wristbandID) {
      Alert.alert(t('addDevice.fillAll'));
      return;
    }

    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (!currentUser) {
      Alert.alert(t('addDevice.noUser'));
      return;
    }

    try {
      await addDoc(collection(db, "Wristbands"), {
        name: deviceName,
        userID: wristbandID,
        ownerID: currentUser.uid
      });
      Alert.alert(t('addDevice.added'));
      router.push("/(tabs)/MyDevices");
    } catch (error) {
      console.error("Error adding wristband:", error);
      Alert.alert(t('addDevice.failed'));
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#bb3a40" />
      </TouchableOpacity>

      <Text style={styles.title}>{t('addDevice.title')}</Text>

      <TextInput
        style={styles.input}
        placeholder={t('addDevice.name')}
        placeholderTextColor="#888"
        value={deviceName}
        onChangeText={setDeviceName}
      />
      <TextInput
        style={styles.input}
        placeholder={t('field.wristbandId')}
        placeholderTextColor="#888"
        value={wristbandID}
        onChangeText={setWristbandID}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>{t('devices.add')}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#141414",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 24,
    fontWeight: "bold",
    alignSelf: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    color: "#fff",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
  saveButton: {
    backgroundColor: "#bb3a40",
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 30,
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
