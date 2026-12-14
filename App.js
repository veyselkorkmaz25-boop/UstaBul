import React, { useState } from 'react';
import { supabase } from './src/lib/supabase';{
  SafeAreaView, View, Text, TextInput, Pressable, ScrollView,
  StyleSheet
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const categories = [
  ['⚡', 'Elektrik'], ['🚰', 'Su tesisatı'], ['🛠️', 'Tamirat'],
  ['🎨', 'Boyacı'], ['🧹', 'Temizlik'], ['❄️', 'Klima']
];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>usta<Text style={styles.gold}>bul</Text></Text>
          <Text style={styles.loginText}>Giriş yap</Text>
        </Pr
     <Pressable onPress={() => setScreen('register')} style={styles.loginButton}>
        </View>essable>

      {screen === 'home' ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>USTANI BUL, İŞİNİ HALLET</Text>
            <Text style={styles.title}>Aradığın usta,{'\n'}bir tık uzağında.</Text>
            <Text style={styles.subtitle}>İhtiyacını anlat, ustalardan teklifleri karşılaştır.</Text>
            <Pressable style={styles.primary}>
  <Text style={styles.primaryText}>Kayıt Ol</Text>
</Pressable>
            <Text style={styles.note}>Ücretsiz talep oluştur · Teklifleri karşılaştır</Text>
          </View>

          <Text style={styles.sectionTitle}>Hangi hizmet lazım?</Text>
          <View style={styles.grid}>
            {categories.map(([icon, name]) => (
              <Pressable key={name} style={styles.category} onPress={() => setScreen('request')}>
                <Text style={styles.categoryIcon}>{icon}</Text>
                <Text style={styles.categoryName}>{name}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>İşini güvenle hallet.</Text>
            <Text style={styles.infoText}>Teklifleri incele, sana uygun ustayı seç, değerlendirmeleri gör.</Text>
       </View>
<Pressable onPress={() => {
  setRole('provider');
  setScreen('register');
}}>
  <Text style={styles.providerLink}>Usta mısın? Hemen kayıt ol →</Text>
</Pressable>
       </ScrollView>
) : screen === 'register' ? (
  <ScrollView contentContainerStyle={styles.formContent}>
    <Text style={styles.sectionTitle}>Hesap oluştur</Text>
    <TextInput value={fullName} onChangeText={setFullName} placeholder="Ad soyad" style={styles.input} />
    <TextInput value={email} onChangeText={setEmail} placeholder="E-posta" autoCapitalize="none" style={styles.input} />
    <TextInput value={password} onChangeText={setPassword} placeholder="Şifre" secureTextEntry style={styles.input} />
    <Pressable style={styles.primary} onPress={async () => {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, role } }
      });
      alert(error ? error.message : 'Kayıt başarılı! E-postanı kontrol et.');
    }}>
      <Text style={styles.primaryText}>Kayıt ol</Text>
    </Pressable>
  </ScrollView>
      ) : screen === 'login' ? (
        <ScrollView contentContainerStyle={styles.formContent}>
          <Text style={styles.sectionTitle}>UstaBul'a hoş geldin</Text>
          <Text style={styles.subtitle}>Devam etmek için hesap bilgilerini gir.</Text>
          <View style={styles.roleRow}>
            <Pressable onPress={() => setRole('customer')} style={[styles.role, role === 'customer' && styles.roleActive]}>
              <Text style={role === 'customer' ? styles.roleTextActive : styles.roleText}>Müşteriyim</Text>
            </Pressable>
            <Pressable onPress={() => setRole('provider')} style={[styles.role, role === 'provider' && styles.roleActive]}>
              <Text style={role === 'provider' ? styles.roleTextActive : styles.roleText}>Ustayım</Text>
            </Pressable>
          </View>
          <TextInput value={email} onChangeText={setEmail} placeholder="E-posta adresi" autoCapitalize="none" keyboardType="email-address" style={styles.input} />
          <TextInput value={password} onChangeText={setPassword} placeholder="Şifre" secureTextEntry style={styles.input} />
          <Pressable style={styles.primary}>
            <Text style={styles.primaryText}>Giriş yap</Text>
          </Pressable>
          <Text style={styles.helper}>Hesap işlemlerini bağlantıyı tamamlayınca etkinleştireceğiz.</Text>
          <Pressable onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Ana sayfaya dön</Text>
          </Pressable>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.formContent}>
          <Text style={styles.sectionTitle}>İş talebi oluştur</Text>
          <Text style={styles.subtitle}>Talep formunu bir sonraki adımda tamamlayacağız.</Text>
          <Pressable style={styles.primary} onPress={() => setScreen('home')}>
            <Text style={styles.primaryText}>Ana sayfaya dön</Text>
          </Pressable>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FAF9F6' },
  header: { height: 68, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EEEAE2' },
  logo: { fontSize: 27, fontWeight: '800', color: '#252525', letterSpacing: -1.2 },
  gold: { color: '#B28B50' },
  loginButton: { paddingVertical: 9, paddingHorizontal: 15, borderRadius: 20, borderWidth: 1, borderColor: '#D9C7A8' },
  loginText: { color: '#5B472B', fontWeight: '600' },
  content: { padding: 22, paddingBottom: 42 },
  hero: { backgroundColor: '#252A29', borderRadius: 22, padding: 25, marginTop: 10, marginBottom: 30 },
  eyebrow: { color: '#D7B77E', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 16 },
  title: { color: '#FFFFFF', fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -1 },
  subtitle: { color: '#77736B', fontSize: 15, lineHeight: 23, marginTop: 12, marginBottom: 22 },
  primary: { backgroundColor: '#B28B50', paddingVertical: 16, paddingHorizontal: 18, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  primaryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  note: { color: '#C9C5BC', fontSize: 11, textAlign: 'center', marginTop: 14 },
  sectionTitle: { color: '#262626', fontSize: 22, fontWeight: '800', letterSpacing: -0.5, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  category: { width: '31.5%', backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#EEEAE2', paddingVertical: 18, alignItems: 'center' },
  categoryIcon: { fontSize: 27, marginBottom: 9 },
  categoryName: { color: '#333333', fontWeight: '600', fontSize: 12 },
  infoCard: { backgroundColor: '#F0EBDD', borderRadius: 16, padding: 20, marginTop: 28 },
  infoTitle: { fontSize: 18, color: '#403522', fontWeight: '800', marginBottom: 7 },
  infoText: { color: '#6F6554', fontSize: 13, lineHeight: 20 },
  providerLink: { color: '#80623A', fontWeight: '700', textAlign: 'center', marginTop: 25, padding: 10 },
  formContent: { padding: 24, paddingTop: 42 },
  roleRow: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  role: { flex: 1, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#E4DED2', alignItems: 'center' },
  roleActive: { backgroundColor: '#252A29', borderColor: '#252A29' },
  roleText: { color: '#57534B', fontWeight: '600' },
  roleTextActive: { color: '#FFFFFF', fontWeight: '700' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E2D8', borderRadius: 12, padding: 16, marginBottom: 12, fontSize: 15 },
  helper: { color: '#888176', fontSize: 12, lineHeight: 18, marginTop: 14, textAlign: 'center' },
  back: { color: '#80623A', textAlign: 'center', marginTop: 25, fontWeight: '600' }
});
