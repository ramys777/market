import {
  View,
  Text as RNText,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';

/* ✅ GLOBAL TEXT WITH CAIRO */
const Text = ({ style, ...props }) => {
  return <RNText {...props} style={[{ fontFamily: 'CairoRegular' }, style]} />;
};

const banners = [
  {
    id: 1,
    title: 'عروض اليوم',
    subtitle: 'خصومات قوية على المنتجات',
    image: 'https://i.imgur.com/Erp9J0h.png',
  },
  {
    id: 2,
    title: 'منتجات طازجة',
    subtitle: 'أفضل جودة يومياً',
    image: 'https://i.imgur.com/Erp9J0h.png',
  },
];

const categories = [
  { id: 1, title: 'الألبان و الأجبان', image: 'https://i.imgur.com/1bX5QH6.png' },
  { id: 2, title: 'زيت و سمنة', image: 'https://i.imgur.com/3ZQ3Z6F.png' },
  { id: 3, title: 'المكتبة و الألعاب', image: 'https://i.imgur.com/8Km9tLL.png' },
  { id: 4, title: 'منتجات الجمال', image: 'https://i.imgur.com/Z6XbK7P.png' },
  { id: 5, title: 'الخضار و الفواكه', image: 'https://i.imgur.com/Erp9J0h.png' },
  { id: 6, title: 'المخبوزات', image: 'https://i.imgur.com/Erp9J0h.png' },
  { id: 7, title: 'المجمدات', image: 'https://i.imgur.com/Erp9J0h.png' },
  { id: 8, title: 'المشروبات', image: 'https://i.imgur.com/Erp9J0h.png' },
];

const products = [
  {
    id: 1,
    title: 'سيروم الحلزون',
    size: '100 مل',
    price: '239,120',
    image: 'https://i.imgur.com/Erp9J0h.png',
  },
  {
    id: 2,
    title: 'كريم 345',
    size: '50 مل',
    price: '268,400',
    image: 'https://i.imgur.com/Erp9J0h.png',
  },
  {
    id: 3,
    title: 'مزيل عرق رول',
    size: '1 علبة',
    price: '152,500',
    image: 'https://i.imgur.com/Erp9J0h.png',
  },
];

export default function HomeScreen() {
  /* ✅ LOAD FONTS */
  const [fontsLoaded] = useFonts({
    CairoRegular: require('../../assets/fonts/Cairo-Regular.ttf'),
    CairoBold: require('../../assets/fonts/Cairo-Bold.ttf'),
  });

  /* ✅ LOADING SCREEN */
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#5c8f5f" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.icons}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="notifications-outline" size={20} color="#2d5a3f" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="settings-outline" size={20} color="#2d5a3f" />
              </TouchableOpacity>
            </View>

            <View style={styles.location}>
              <Text style={styles.locationText}>التوصيل إلى</Text>
              <Text style={[styles.locationSub, { fontFamily: 'CairoBold' }]}>
                بيت السيدة صافي
              </Text>
            </View>
          </View>

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#666" />
            <TextInput
              placeholder="ابحث عن المنتجات"
              style={[styles.input, { fontFamily: 'CairoRegular' }]}
              placeholderTextColor="#888"
            />
          </View>
        </View>

        {/* BANNERS */}
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={{ marginTop: 15 }}>
          {banners.map((item) => (
            <View key={item.id} style={styles.bannerCard}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.bannerTitle, { fontFamily: 'CairoBold' }]}>
                  {item.title}
                </Text>
                <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
              </View>
              <Image source={{ uri: item.image }} style={styles.bannerImage} />
            </View>
          ))}
        </ScrollView>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { fontFamily: 'CairoBold' }]}>
            تسوق حسب الصنف
          </Text>
          <Text>عرض الكل</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {categories.map((item) => (
            <View key={item.id} style={styles.categoryItem}>
              <View style={styles.circle}>
                <Image source={{ uri: item.image }} style={styles.categoryImage} />
              </View>
              <Text style={styles.categoryText}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* PRODUCTS */}
        <Section title="عروض خاصة" />
        <Section title="المضافة حديثاً" />
        <Section title="طلبتها مسبقاً" />

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FLOAT BUTTON */}
      <TouchableOpacity style={styles.floatingBtn}>
        <Ionicons name="share-social" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

/* SECTION */
const Section = ({ title }) => (
  <View style={{ marginTop: 15 }}>
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { fontFamily: 'CairoBold' }]}>
        {title}
      </Text>
      <Text>عرض الكل</Text>
    </View>

    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {products.map((item) => (
        <View key={item.id} style={styles.productCard}>
          <Image source={{ uri: item.image }} style={styles.productImage} />

          <TouchableOpacity style={styles.addBtn}>
            <Ionicons name="add" size={18} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.productTitle}>{item.title}</Text>
          <Text style={styles.productSize}>{item.size}</Text>
          <Text style={[styles.productPrice, { fontFamily: 'CairoBold' }]}>
            ليرة {item.price}
          </Text>
        </View>
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  header: {
    backgroundColor: '#5c8f5f',
    paddingTop: 60,
    paddingHorizontal: 15,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  icons: { flexDirection: 'row', gap: 10 },

  iconBtn: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 50,
  },

  location: { alignItems: 'flex-end' },

  locationText: { color: '#fff', fontSize: 14 },

  locationSub: { color: '#fff', fontSize: 16 },

  searchBox: {
    marginTop: 15,
    backgroundColor: '#fff',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 45,
  },

  input: { marginLeft: 10, flex: 1, textAlign: 'right' },

  bannerCard: {
    width: 320,
    height: 140,
    backgroundColor: '#2d5a3f',
    borderRadius: 20,
    marginHorizontal: 10,
    flexDirection: 'row',
    padding: 15,
  },

  bannerTitle: { color: '#f4b400', fontSize: 18 },

  bannerSubtitle: { color: '#fff', fontSize: 13, marginTop: 5 },

  bannerImage: { width: 100, height: 100 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 10,
  },

  sectionTitle: { fontSize: 16 },

  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 10,
  },

  categoryItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 15,
  },

  circle: {
    width: 65,
    height: 65,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#f4b400',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  categoryImage: { width: 35, height: 35 },

  categoryText: { marginTop: 6, fontSize: 11, textAlign: 'center' },

  productCard: {
    width: 140,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    borderRadius: 15,
    padding: 10,
  },

  productImage: { width: '100%', height: 90 },

  addBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#5c8f5f',
    borderRadius: 50,
    padding: 5,
  },

  productTitle: { fontSize: 13, marginTop: 5 },

  productSize: { fontSize: 12, color: '#777' },

  productPrice: { color: '#5c8f5f', marginTop: 5 },

  floatingBtn: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: '#5c8f5f',
    padding: 15,
    borderRadius: 50,
  },
});