
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      {/* プロフィール情報 */}
      <View style={styles.profile}>
        <Image
          source={{
            uri: 'https://placehold.co/150x150/png',
          }}
          style={styles.profileImage}
        />

        <Text style={styles.username}>Chihiro</Text>
        <Text style={styles.userId}>@chihiro</Text>

        <Text style={styles.bio}>
          My memories, my life.
        </Text>

        {/* 投稿数 */}
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>投稿</Text>
          </View>
        </View>

        {/* プロフィール編集 */}
        <Pressable style={styles.editButton}>
          <Text style={styles.editButtonText}>
            プロフィールを編集
          </Text>
        </Pressable>
      </View>

      {/* 投稿一覧 */}
      <View style={styles.postSection}>
        <Text style={styles.sectionTitle}>投稿一覧</Text>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            まだ投稿がありません
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  profile: {
    alignItems: 'center',
    padding: 25,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#EEEEEE',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15,
  },
  userId: {
    fontSize: 14,
    color: '#888888',
    marginTop: 5,
  },
  bio: {
    fontSize: 14,
    marginTop: 15,
  },
  stats: {
    flexDirection: 'row',
    marginTop: 25,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 13,
    color: '#888888',
  },
  editButton: {
    width: '100%',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#7952B3',
    alignItems: 'center',
    marginTop: 20,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  postSection: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999999',
  },
});
