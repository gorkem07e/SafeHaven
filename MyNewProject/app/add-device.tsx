import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import { db } from "@/firebaseConfig";

export default function AddDeviceScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [beaconID, setBeaconID] = useState("");

  const handleSubmit = async () => {
    if (!name || !surname  || !beaconID) {
      Alert.alert("Please enter both name and surname.");
      return;
    }
    const beaconLat = 30 + Math.random() * 2;
    const beaconLng = 36 + Math.random() * 2;

    try {
      const beaconRef = await addDoc(collection(db, "Beacons"), {
        location: {
          lat: beaconLat,
          lng: beaconLng,
        },
        //TODO: oğuz buraya ne yazcak baksana
        ownerID:'test-owner',
      }
    );
      Alert.alert("Beacon basarıyla eklendi.");
      router.push("/(tabs)/MyDevices");
    } catch (error) {
      console.error("Beacon veya wristband eklenirken hata:", error);
      Alert.alert("Please enter both name and surname.");
    }
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#bb3a40" />
      </TouchableOpacity>

      <Text style={styles.title}>Add New Person</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Surname"
        placeholderTextColor="#888"
        value={surname}
        onChangeText={setSurname}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Beacon ID"
        placeholderTextColor="#888"
        value={beaconID}
        onChangeText={setBeaconID}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>Add Device</Text>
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
