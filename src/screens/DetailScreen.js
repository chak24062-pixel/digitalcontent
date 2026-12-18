// src/screens/DetailScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { POST_FIELDS } from '../constants/postFilds';
import {
  isRevealed,
  getRemainingTimeText,
  toValidDate,
} from '../utils/dataUtils';

export default function DetailScreen({ route }) {
  // 前の画面から渡された投稿データを受け取る
  const post = route?.params?.post || {};

  const imageUrl = post[POST_FIELDS.IMAGE_URL];
  const mosaicImageUrl = post[POST_FIELDS.MOSAIC_IMAGE_URL];
  const caption = post[POST_FIELDS.CAPTION];
  const createdAt = post[POST_FIELDS.CREATED_AT];
  const revealAt = post[POST_FIELDS.REVEAL_AT];

  // 現在公開済みかどうかの状態
  const [revealed, setRevealed] = useState(() => isRevealed(revealAt, createdAt));
  const [remainingText, setRemainingText] = useState(() =>
    getRemainingTimeText(revealAt, createdAt)
  );

  // 画面を開きっぱなしでも時間が来たら自動で切り替わるように1秒ごとにチェック
  useEffect(() => {
    const updateStatus = () => {
      setRevealed(isRevealed(revealAt, createdAt));
      setRemainingText(getRemainingTimeText(revealAt, createdAt));
    };

    updateStatus();
    const timer = setInterval(updateStatus, 1000);
    return () => clearInterval(timer);
  }, [revealAt, createdAt]);

  // 投稿日時のフォーマット（例: 2026/12/4 10:00）
  const createdDate = toValidDate(createdAt);
  const formattedDate = createdDate
  ? `${createdDate.getFullYear()}/${createdDate.getMonth() + 1}/${createdDate.getDate()} ${String(
      createdDate.getHours()
    ).padStart(2, '0')}:${String(
      createdDate.getMinutes()
    ).padStart(2, '0')}:${String(
      createdDate.getSeconds()
    ).padStart(2, '0')}`
  : '';

  // 投稿データが渡されていない場合
  if (!route?.params?.post) {
    return (
      <View style={styles.container}>
        <Text style={{ padding: 16 }}>
          投稿データがありません。
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* 写真表示エリア（公開前＝モザイク / 公開後＝元画像） */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: revealed ? imageUrl : mosaicImageUrl }}
          style={styles.image}
          blurRadius={revealed ? 0 : 15} // モザイク画像が荒くない場合の保険ぼかし
        />

        {/* 公開前だけバッジを表示 */}
        {!revealed && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🔒 {remainingText}</Text>
          </View>
        )}
      </View>

      {/* 投稿日時とキャプション */}
      <View style={styles.infoBox}>
        <Text style={styles.dateText}>投稿日時: {formattedDate}</Text>
        {caption ? <Text style={styles.captionText}>{caption}</Text> : null}
      </View>

      {/* ※ここに後でDさん担当の「いいねボタン」「コメント欄」が追加されます */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
  },
  imageWrapper: {
  position: 'relative',
  width: '100%',
  maxWidth: 450,
  alignSelf: 'center',
  aspectRatio: 1,
  borderRadius: 16,
  overflow: 'hidden',
  backgroundColor: '#E5E7EB',
},
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(124, 58, 237, 0.9)', // メインカラー紫
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  infoBox: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  captionText: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
});