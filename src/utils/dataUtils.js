// デモモード：trueなら10分、falseなら7日
const IS_DEMO_MODE = true;

// 公開までの時間（分）
export const REVEAL_DELAY_MINUTES =
  IS_DEMO_MODE ? 10 : 7 * 24 * 60;


// 日付データをDate型に変換する
export const toValidDate = (dateInput) => {
  if (dateInput == null) return null;

  // FirebaseのTimestamp型にも対応
  const date =
    typeof dateInput.toDate === 'function'
      ? dateInput.toDate()
      : new Date(dateInput);

  return Number.isNaN(date.getTime()) ? null : date;
};


// 公開日時を計算する
export const getRevealAt = (createdAt) => {
  const date = toValidDate(createdAt);

  if (!date) return null;

  return new Date(
    date.getTime() + REVEAL_DELAY_MINUTES * 60 * 1000
  );
};


// 公開時間を過ぎたか判定する
export const isRevealed = (revealAt, createdAt = null) => {
  const targetDate =
    toValidDate(revealAt) || getRevealAt(createdAt);

  if (!targetDate) return false;

  return Date.now() >= targetDate.getTime();
};


// 公開までの残り時間を計算する
export const getRemainingTimeText = (
  revealAt,
  createdAt = null
) => {
  const targetDate =
    toValidDate(revealAt) || getRevealAt(createdAt);

  if (!targetDate) return '公開日時未設定';

  const diffMs = targetDate.getTime() - Date.now();

  if (diffMs <= 0) return '公開済み';

  const diffSeconds = Math.ceil(diffMs / 1000);
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays >= 1) {
    return `あと${diffDays}日で公開`;
  }

  if (diffHours >= 1) {
    return `あと${diffHours}時間で公開`;
  }

  if (diffMinutes >= 1) {
    return `あと${diffMinutes}分で公開`;
  }

  return `あと${diffSeconds}秒で公開`;
};
