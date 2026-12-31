
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

// 仮データ
const SAMPLE_POSTS = [
  {
    id: '1',
    userName: 'Chihiro',
    userId: '@chihiro',
    time: '12:30',
    caption: '今日もいい一日だった 📷',
    likes: 12,
    comments: 3,
    revealed: false,
    remaining: '08:32',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800',
  },
  {
    id: '2',
    userName: 'Minami',
    userId: '@minami',
    time: '10:15',
    caption: 'カフェでゆっくり ☕',
    likes: 8,
    comments: 2,
    revealed: true,
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800',
  },
];

export default function HomeScreen({ navigation }) {
  const [likedPosts, setLikedPosts] = useState([]);

  const toggleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id)
        ? prev.filter((postId) => postId !== id)
        : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ヘッダー */}
        <View style={styles.header}>
          <Text style={styles.logo}>mosic.</Text>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => {}}
          >
            <Ionicons
              name="notifications-outline"
              size={23}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>

        {/* メッセージ */}
        <View style={styles.intro}>
          <Text style={styles.date}>YOUR DAILY MOMENTS</Text>
          <Text style={styles.heading}>
            今日の思い出を、{'\n'}見つけよう。
          </Text>
          <Text style={styles.subtitle}>
            友達の日常をのぞいてみよう。
          </Text>
        </View>

        {/* 投稿一覧 */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>みんなの投稿</Text>
          <Text style={styles.postCount}>LATEST</Text>
        </View>

        {SAMPLE_POSTS.map((post) => {
          const liked = likedPosts.includes(post.id);

          return (
            <View key={post.id} style={styles.postCard}>
              {/* 投稿者 */}
              <View style={styles.postHeader}>
                <View style={styles.avatar}>
                  <Ionicons
                    name="person"
                    size={20}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.userInfo}>
                  <Text style={styles.userName}>
                    {post.userName}
                  </Text>
                  <Text style={styles.userId}>
                    {post.userId} · 今日 {post.time}
                  </Text>
                </View>

                <TouchableOpacity>
                  <Ionicons
                    name="ellipsis-horizontal"
                    size={22}
                    color={colors.subText}
                  />
                </TouchableOpacity>
              </View>

              {/* 写真 */}
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: post.image }}
                  style={styles.postImage}
                  resizeMode="cover"
                  blurRadius={post.revealed ? 0 : 25}
                />

                {!post.revealed && (
                  <View style={styles.mosaicOverlay}>
                    <Ionicons
                      name="hourglass-outline"
                      size={28}
                      color="#FFFFFF"
                    />
                    <Text style={styles.remainingText}>
                      公開まであと
                    </Text>
                    <Text style={styles.remainingTime}>
                      {post.remaining}
                    </Text>
                    <Text style={styles.waitingText}>
                      写真が公開されるまでお楽しみ
                    </Text>
                  </View>
                )}
              </View>

              {/* いいね・コメント */}
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => toggleLike(post.id)}
                >
                  <Ionicons
                    name={liked ? 'heart' : 'heart-outline'}
                    size={23}
                    color={liked ? '#E87991' : colors.text}
                  />
                  <Text style={styles.actionText}>
                    {post.likes + (liked ? 1 : 0)}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={22}
                    color={colors.text}
                  />
                  <Text style={styles.actionText}>
                    {post.comments}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* キャプション */}
              <Text style={styles.caption}>
                <Text style={styles.captionUser}>
                  {post.userName}　
                </Text>
                {post.caption}
              </Text>
            </View>
          );
        })}

        <View style={styles.bottomSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: -1,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  intro: {
    marginTop: 28,
    marginBottom: 30,
  },
  date: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: 2,
    marginBottom: 10,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
    lineHeight: 37,
  },
  subtitle: {
    fontSize: 13,
    color: colors.subText,
    marginTop: 9,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  postCount: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: 1.5,
  },
  postCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 12,
    marginBottom: 18,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EEE8FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
    marginLeft: 10,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  userId: {
    fontSize: 11,
    color: colors.subText,
    marginTop: 3,
  },
  imageContainer: {
    height: 230,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  mosaicOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(40, 30, 55, 0.30)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  remainingText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 10,
  },
  remainingTime: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 3,
  },
  waitingText: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    marginBottom: 10,
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 12,
    color: colors.text,
  },
  caption: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 20,
    marginBottom: 3,
  },
  captionUser: {
    fontWeight: 'bold',
  },
  bottomSpace: {
    height: 20,
  },
});
