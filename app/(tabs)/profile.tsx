import React from "react";
import {
  ScrollView,
  View,
  Text as RNText,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useFonts } from "expo-font";

/* ✅ CUSTOM TEXT COMPONENT USING CAIRO */
const Text = ({ style, ...props }) => {
  return <RNText {...props} style={[{ fontFamily: "CairoRegular" }, style]} />;
};

// ================= Profile Screen =================
export default function Profile() {
  const navigation = useNavigation();

  /* ✅ LOAD FONTS */
  const [fontsLoaded] = useFonts({
    CairoRegular: require("../../assets/fonts/Cairo-Regular.ttf"),
    CairoBold: require("../../assets/fonts/Cairo-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#5c8f5f" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { fontFamily: "CairoBold" }]}>
          الإعدادات
        </Text>
      </View>

      {/* Top Row */}
      <View style={styles.topRow}>
        {/* Switch */}
        <View style={styles.switchBox}>
          <Switch value={true} />
        </View>

        {/* User */}
        <View style={styles.userRow}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
            }}
            style={styles.avatar}
          />

          <View style={{ alignItems: "flex-end" }}>
            <Text style={[styles.name, { fontFamily: "CairoBold" }]}>نور صافي</Text>
            <Text style={[styles.phone, { fontFamily: "CairoRegular" }]}>0994670612</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionDivider} />

      {/* Section 1 */}
      <MenuItem
        title="الملف الشخصي"
        icon="person"
        onPress={() => navigation.navigate("EditProfile")}
      />
      <MenuItem
        title="العناوين المحفوظة"
        icon="location"
        onPress={() => alert("Go to Saved Addresses")}
      />
      <MenuItem
        title="منتجات قد نفذت"
        icon="notifications"
        onPress={() => alert("Go to Out of Stock Products")}
      />

      <View style={styles.sectionDivider} />

      {/* Section 2 */}
      <MenuItem title="دعوة الأصدقاء" icon="share-social" onPress={() => alert("Invite Friends")} />
      <MenuItem title="سياسة الاستخدام" icon="shield-checkmark" onPress={() => alert("Usage Policy")} />
      <MenuItem title="الاتصال بكمون" icon="call" onPress={() => alert("Contact Komon")} />

      <View style={styles.sectionDivider} />

      {/* Section 3 */}
      <MenuItem title="اللغة" icon="globe" onPress={() => alert("Language Settings")} />
      <MenuItem title="انضم الينا" icon="bicycle" onPress={() => alert("Join Us")} />
      <MenuItem title="تسجيل خروج" icon="log-out" onPress={() => alert("Logout")} />
    </ScrollView>
  );
}

// ================= Menu Item =================
function MenuItem({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon: any;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      {/* Left Arrow */}
      <Ionicons name="chevron-back" size={20} color="#E6B800" />

      {/* Title */}
      <Text style={[styles.menuText, { fontFamily: "CairoRegular" }]}>{title}</Text>

      {/* Right Icon */}
      <Ionicons name={icon} size={22} color="#5c8f5f" />
    </TouchableOpacity>
  );
}

// ================= Styles =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  header: {
    backgroundColor: "#4E8B5B",
    paddingTop: 50,
    paddingBottom: 25,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 15,
  },

  switchBox: {
    backgroundColor: "#d9dee3",
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  userRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },

  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
  },

  phone: {
    color: "#666",
    marginTop: 4,
  },

  sectionDivider: {
    height: 6,
    backgroundColor: "#cfd8d3",
    marginVertical: 15,
  },

  menuItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  menuText: {
    flex: 1,
    textAlign: "right",
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
});