import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  // ここは現在のfirebase.jsの設定値をそのまま残す
  apiKey: "現在の値",
  authDomain: "mosaic-70801.firebaseapp.com",
  projectId: "mosaic-70801",
  storageBucket: "mosaic-70801.firebasestorage.app",
  messagingSenderId: "現在の値",
  appId: "現在の値",
};

const app = initializeApp(firebaseConfig);

// 認証状態をAsyncStorageに保存
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firebaseサービス
export const db = getFirestore(app);
export const storage = getStorage(app);