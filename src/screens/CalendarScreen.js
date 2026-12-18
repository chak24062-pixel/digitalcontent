
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

import colors from '../constants/colors';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

export default function CalendarScreen({
  posts = [],
  onPressHome,
  onPressSettings,
}) {
  const today = new Date();

  // 日付を YYYY-MM-DD 形式にする
  const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const todayKey = formatDateKey(today);

  // 現在表示している年月
  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  // 選択中の日付
  const [selectedDate, setSelectedDate] = useState(todayKey);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 投稿の日付を取得
  const getPostDate = (post) => {
    const value = post.date || post.createdAt;

    if (!value) return null;

    // YYYY-MM-DD または ISO形式
    if (typeof value === 'string') {
      return value.substring(0, 10);
    }

    // Date型
    if (value instanceof Date) {
      return formatDateKey(value);
    }

    // Firebase Timestamp型
    if (value.toDate) {
      return formatDateKey(value.toDate());
    }

    return null;
  };

  // 投稿がある日付を取得
  const postedDates = new Set(
    posts.map(getPostDate).filter(Boolean)
  );

  // 選択した日付の投稿を取得
  const selectedPosts = posts.filter(
    (post) => getPostDate(post) === selectedDate
  );

  // 月の日数と最初の曜日
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  // カレンダーの日付配列
  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, i) => i + 1),
  ];

  // 週単位に調整
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  // 前月・翌月へ移動
  const changeMonth = (amount) => {
    setCurrentDate(
      new Date(year, month + amount, 1)
    );
    setSelectedDate(null);
  };

  // 選択日を表示
  const selectedDateText = selectedDate
    ? `${Number(selectedDate.substring(0, 4))}年${Number(selectedDate.substring(5, 7))}月${Number(selectedDate.substring(8, 10))}日`
    : '日付を選択してください';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >

      {/* ヘッダー */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={onPressHome}
        >
          <Text style={styles.homeText}>‹ Home</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>カレンダー</Text>

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={onPressSettings}
        >
          <Text style={styles.settingsText}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* 年月切り替え */}
      <View style={styles.monthHeader}>
        <TouchableOpacity onPress={() => changeMonth(-1)}>
          <Text style={styles.arrow}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.monthTitle}>
          {year}年 {month + 1}月
        </Text>

        <TouchableOpacity onPress={() => changeMonth(1)}>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* 曜日 */}
      <View style={styles.weekRow}>
        {WEEKDAYS.map((day, index) => (
          <Text
            key={day}
            style={[
              styles.weekday,
              index === 0 && styles.sunday,
              index === 6 && styles.saturday,
            ]}
          >
            {day}
          </Text>
        ))}
      </View>

      {/* カレンダー */}
      <View style={styles.calendar}>
        {calendarDays.map((day, index) => {
          const dateKey = day
            ? formatDateKey(new Date(year, month, day))
            : null;

          const isToday = dateKey === todayKey;
          const isSelected = dateKey === selectedDate;
          const hasPost = dateKey && postedDates.has(dateKey);

          return (
            <TouchableOpacity
              key={index}
              style={styles.dayCell}
              disabled={day === null}
              onPress={() => setSelectedDate(dateKey)}
            >
              {day !== null && (
                <>
                  <View
                    style={[
                      styles.dayCircle,
                      isToday && styles.today,
                      isSelected && styles.selectedDay,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        index % 7 === 0 && styles.sunday,
                        index % 7 === 6 && styles.saturday,
                        (isToday || isSelected) &&
                          styles.selectedText,
                      ]}
                    >
                      {day}
                    </Text>
                  </View>

                  {/* 投稿がある日の紫色の丸 */}
                  <View
                    style={[
                      styles.postDot,
                      hasPost && styles.activePostDot,
                    ]}
                  />
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 選択した日付 */}
      <View style={styles.selectedInfo}>
        <Text style={styles.selectedTitle}>
          選択した日付
        </Text>

        <Text style={styles.selectedDate}>
          {selectedDateText}
        </Text>

        <Text style={styles.postCount}>
          {selectedPosts.length}件の投稿
        </Text>
      </View>

      {/* 写真一覧 */}
      <View style={styles.photoSection}>
        <Text style={styles.sectionTitle}>
          投稿した写真
        </Text>

        {selectedPosts.length > 0 ? (
          <View style={styles.photoList}>
            {selectedPosts.map((post, index) => {
              const imageUrl = post.imageUrl;

              return (
                <View
                  key={post.id || index}
                  style={styles.photoItem}
                >
                  {imageUrl ? (
                    <Image
                      source={{ uri: imageUrl }}
                      style={styles.photo}
                    />
                  ) : (
                    <View style={styles.photoPlaceholder}>
                      <Text>写真なし</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              この日の投稿はありません
            </Text>
          </View>
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // ヘッダー
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 65,
  },

  homeButton: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },

  homeText: {
    fontSize: 18,
    color: colors.text,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },

  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1689E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  settingsText: {
    color: colors.white,
    fontSize: 25,
  },

  // 月切り替え
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },

  monthTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
  },

  arrow: {
    fontSize: 38,
    color: '#9B7AE5',
    paddingHorizontal: 15,
  },

  // 曜日
  weekRow: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  weekday: {
    width: '14.2857%',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  sunday: {
    color: '#E57373',
  },

  saturday: {
    color: '#60A5FA',
  },

  // 日付
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dayCell: {
    width: '14.2857%',
    height: 68,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  dayCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dayText: {
    fontSize: 17,
    color: colors.text,
  },

  today: {
    borderWidth: 1.5,
    borderColor: colors.primary,
  },

  selectedDay: {
    backgroundColor: colors.primary,
  },

  selectedText: {
    color: colors.white,
    fontWeight: 'bold',
  },

  // 投稿マーク
  postDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 3,
  },

  activePostDot: {
    backgroundColor: colors.primary,
  },

  // 選択日情報
  selectedInfo: {
    marginTop: 25,
    padding: 20,
    backgroundColor: colors.surface,
    borderRadius: 18,
  },

  selectedTitle: {
    fontSize: 14,
    color: colors.subText,
    marginBottom: 8,
  },

  selectedDate: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.text,
  },

  postCount: {
    fontSize: 13,
    color: colors.subText,
    marginTop: 8,
  },

  // 写真一覧
  photoSection: {
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },

  photoList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  photoItem: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  photoPlaceholder: {
    flex: 1,
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyContainer: {
    padding: 25,
    backgroundColor: colors.surface,
    borderRadius: 15,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 14,
    color: colors.subText,
  },
});
