
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

// 今日からの日数で日付を作成
const getDateOffset = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date;
};

const formatDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// 仮データ（自分の投稿のみ）
const SAMPLE_POSTS = [
  {
    id: '1',
    date: formatDateKey(getDateOffset(0)),
    time: '12:30',
    caption: '今日もいい一日だった 📷',
    revealed: false,
    imageUrl:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600',
  },
  {
    id: '2',
    date: formatDateKey(getDateOffset(-1)),
    time: '15:20',
    caption: 'きれいな景色を見つけた',
    revealed: true,
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
  },
  {
    id: '3',
    date: formatDateKey(getDateOffset(-4)),
    time: '18:45',
    caption: '友達との思い出 ✨',
    revealed: true,
    imageUrl:
      'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=600',
  },
  {
    id: '4',
    date: formatDateKey(getDateOffset(-4)),
    time: '20:10',
    caption: '楽しい時間だった！',
    revealed: false,
    imageUrl:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
  },
  {
    id: '5',
    date: formatDateKey(getDateOffset(-9)),
    time: '10:15',
    caption: '休日のお出かけ ☀️',
    revealed: true,
    imageUrl:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600',
  },
];

export default function CalendarScreen() {
  const today = new Date();
  const todayKey = formatDateKey(today);

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(todayKey);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 投稿がある日付
  const postedDates = new Set(
    SAMPLE_POSTS.map((post) => post.date)
  );

  // 選択した日の投稿
  const selectedPosts = SAMPLE_POSTS.filter(
    (post) => post.date === selectedDate
  );

  // カレンダーの日数
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, i) => i + 1),
  ];

  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  // 月の切り替え
  const changeMonth = (amount) => {
    setCurrentDate(new Date(year, month + amount, 1));
    setSelectedDate(null);
  };

  // 選択日の表示
  const selectedDateText = selectedDate
    ? `${Number(selectedDate.substring(5, 7))}月${Number(
        selectedDate.substring(8, 10)
      )}日`
    : '日付を選択してください';

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* ヘッダー */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>mosic.</Text>
            <Text style={styles.headerSubtitle}>
              YOUR MEMORIES
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="calendar-outline"
              size={23}
              color={colors.primary}
            />
          </View>
        </View>

        {/* タイトル */}
        <View style={styles.intro}>
          <Text style={styles.heading}>
            思い出を振り返ろう。
          </Text>
          <Text style={styles.description}>
            あなたが投稿した日々の記録。
          </Text>
        </View>

        {/* カレンダーカード */}
        <View style={styles.calendarCard}>
          {/* 月切り替え */}
          <View style={styles.monthHeader}>
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => changeMonth(-1)}
            >
              <Ionicons
                name="chevron-back"
                size={22}
                color={colors.text}
              />
            </TouchableOpacity>

            <Text style={styles.monthTitle}>
              {year}年 {month + 1}月
            </Text>

            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => changeMonth(1)}
            >
              <Ionicons
                name="chevron-forward"
                size={22}
                color={colors.text}
              />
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

          {/* 日付 */}
          <View style={styles.calendar}>
            {calendarDays.map((day, index) => {
              const dateKey = day
                ? formatDateKey(new Date(year, month, day))
                : null;

              const isToday = dateKey === todayKey;
              const isSelected = dateKey === selectedDate;
              const hasPost =
                dateKey && postedDates.has(dateKey);

              return (
                <TouchableOpacity
                  key={index}
                  style={styles.dayCell}
                  disabled={day === null}
                  onPress={() => setSelectedDate(dateKey)}
                  activeOpacity={0.7}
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

          {/* 凡例 */}
          <View style={styles.legend}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>
              投稿した日
            </Text>
          </View>
        </View>

        {/* 選択日の投稿 */}
        <View style={styles.photoSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                {selectedDateText}
              </Text>
              <Text style={styles.sectionSubtitle}>
                あなたの思い出
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {selectedPosts.length} POSTS
              </Text>
            </View>
          </View>

          {selectedPosts.length > 0 ? (
            <View style={styles.photoList}>
              {selectedPosts.map((post) => (
                <View
                  key={post.id}
                  style={styles.photoItem}
                >
                  <Image
                    source={{ uri: post.imageUrl }}
                    style={styles.photo}
                    blurRadius={post.revealed ? 0 : 20}
                  />

                  {!post.revealed && (
                    <View style={styles.lockOverlay}>
                      <Ionicons
                        name="lock-closed"
                        size={17}
                        color="#FFFFFF"
                      />
                    </View>
                  )}

                  <View style={styles.photoTime}>
                    <Text style={styles.photoTimeText}>
                      {post.time}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="images-outline"
                  size={32}
                  color={colors.primary}
                />
              </View>

              <Text style={styles.emptyTitle}>
                まだ思い出がありません
              </Text>

              <Text style={styles.emptyText}>
                この日に投稿すると、ここに写真が表示されます。
              </Text>
            </View>
          )}
        </View>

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

  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },

  // ヘッダー
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: -1,
  },

  headerSubtitle: {
    fontSize: 9,
    color: colors.subText,
    letterSpacing: 2,
    marginTop: 2,
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // タイトル
  intro: {
    marginTop: 28,
    marginBottom: 24,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },

  description: {
    fontSize: 13,
    color: colors.subText,
    marginTop: 8,
  },

  // カレンダー
  calendarCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 14,
  },

  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
    paddingHorizontal: 4,
  },

  monthTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.text,
  },

  arrowButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  weekRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  weekday: {
    width: '14.2857%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },

  sunday: {
    color: '#E57373',
  },

  saturday: {
    color: '#60A5FA',
  },

  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dayCell: {
    width: '14.2857%',
    height: 49,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  dayCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dayText: {
    fontSize: 14,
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

  postDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 2,
  },

  activePostDot: {
    backgroundColor: colors.primary,
  },

  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 7,
  },

  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },

  legendText: {
    fontSize: 11,
    color: colors.subText,
  },

  // 写真一覧
  photoSection: {
    marginTop: 30,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: colors.subText,
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: '#F0EBFA',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 11,
  },

  countText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: 0.5,
  },

  photoList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  photoItem: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },

  photo: {
    width: '100%',
    height: '100%',
  },

  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(50, 40, 70, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  photoTime: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 4,
    paddingHorizontal: 5,
  },

  photoTimeText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: 'bold',
  },

  // 投稿がない場合
  emptyContainer: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EEE8FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
  },

  emptyText: {
    fontSize: 12,
    color: colors.subText,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },

  bottomSpace: {
    height: 20,
  },
});
