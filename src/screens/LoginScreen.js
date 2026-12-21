
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function LoginScreen({ navigation }) {

  // 仮ログイン処理
  const handleGoogleLogin = () => {
    console.log('Googleログインボタンが押された');
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>

      {/* ロゴ */}
      <View style={styles.header}>
        <Text style={styles.logo}>mosaic.</Text>
        <Text style={styles.subtitle}>
          あなたの思い出を、少しずつ。
        </Text>
      </View>

      {/* ログインエリア */}
      <View style={styles.loginArea}>
        <Text style={styles.title}>Welcome!</Text>

        <Text style={styles.description}>
          Googleアカウントでログインしてください
        </Text>

        <Pressable
          style={styles.googleButton}
          onPress={handleGoogleLogin}
        >
          <Text style={styles.googleButtonText}>
            Googleでログイン
          </Text>
        </Pressable>

        <Text style={styles.note}>
          初めての方はログインと同時にアカウントが作成されます。
        </Text>
      </View>

      {/* フッター */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 mosaic.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingVertical: 60,
  },
  header: {
    alignItems: 'center',
    marginTop: 70,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#8B78D6',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#999999',
    marginTop: 10,
  },
  loginArea: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 12,
  },
  description: {
    fontSize: 13,
    color: '#888888',
    marginBottom: 30,
  },
  googleButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    elevation: 2,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#444444',
  },
  note: {
    fontSize: 11,
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#BBBBBB',
  },
});
