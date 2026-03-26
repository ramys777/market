import React from "react";
import {
  ScrollView,
  View,
  Text as RNText,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Switch,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";

/* ✅ CUSTOM TEXT COMPONENT USING CAIRO */
const Text = ({ style, ...props }) => {
  return <RNText {...props} style={[{ fontFamily: "CairoRegular" }, style]} />;
};

export default function EditProfile() {
  /* ✅ LOAD FONTS */
  const [fontsLoaded] = useFonts({
    CairoRegular: require("../assets/fonts/Cairo-Regular.ttf"),
    CairoBold: require("../assets/fonts/Cairo-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#5c8f5f" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      {/* Removed Top Banner */}

      {/* Phone */}
      <Text style={[styles.label, { fontFamily: "CairoBold" }]}>رقم الهاتف *</Text>
      <View style={styles.input}>
        <TextInput
          placeholder="0994670612"
          style={[styles.textInput, { fontFamily: "CairoRegular" }]}
        />
        <Ionicons name="pencil" size={18} color="#999" />
      </View>

      {/* Name */}
      <Text style={[styles.label, { fontFamily: "CairoBold" }]}>الاسم الكامل *</Text>
      <View style={styles.input}>
        <TextInput
          placeholder="نور صافي"
          style={[styles.textInput, { fontFamily: "CairoRegular" }]}
        />
      </View>

      {/* Birthdate */}
      <Text style={[styles.label, { fontFamily: "CairoBold" }]}>تاريخ الميلاد *</Text>
      <View style={styles.input}>
        <TextInput
          placeholder="1984-1-1"
          style={[styles.textInput, { fontFamily: "CairoRegular" }]}
        />
      </View>

      {/* Gender */}
      <Text style={[styles.label, { fontFamily: "CairoBold" }]}>الجنس *</Text>
      <View style={styles.genderRow}>
        <TouchableOpacity style={styles.genderBox}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png" }}
            style={styles.genderImg}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.genderBox}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/4140/4140051.png" }}
            style={styles.genderImg}
          />
        </TouchableOpacity>
      </View>

      {/* Toggle */}
      <View style={styles.toggleRow}>
        <Switch value={false} />
        <View style={styles.toggleTextBox}>
          <Text style={[styles.toggleText, { fontFamily: "CairoRegular" }]}>
            تفعيل وضع توفير البيانات
          </Text>
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveBtn}>
        <Text style={[styles.saveText, { fontFamily: "CairoBold" }]}>حفظ</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },

  input: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },

  genderRow: {
    flexDirection: "row-reverse",
    justifyContent: "flex-start",
    gap: 15,
    marginBottom: 15,
  },

  genderBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  genderImg: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },

  toggleRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginVertical: 20,
  },

  toggleTextBox: {
    marginRight: 10,
  },

  toggleText: {
    fontSize: 16,
    color: "#333",
  },

  saveBtn: {
    backgroundColor: "#4E8B5B",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 30,
  },

  saveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});