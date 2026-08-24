import { CardMeta, CardType, ResultType } from '../types/cooking';

export const COOKING_CARDS: Record<CardType, CardMeta> = {
  pot: {
    id: 'pot',
    name: '냄비',
    emoji: '🥘',
    color: '#3b82f6',
    bgColor: '#dbeafe',
    borderColor: '#1d4ed8',
    actionText: '냄비 올리기',
    description: '가스레인지 위에 튼튼한 냄비를 올려놓아요.',
  },
  water: {
    id: 'water',
    name: '물',
    emoji: '💧',
    color: '#06b6d4',
    bgColor: '#cffafe',
    borderColor: '#0891b2',
    actionText: '물 붓기',
    description: '라면을 끓일 맑고 깨끗한 물을 부어요.',
  },
  fire: {
    id: 'fire',
    name: '불',
    emoji: '🔥',
    color: '#ef4444',
    bgColor: '#fee2e2',
    borderColor: '#b91c1c',
    actionText: '불 켜기',
    description: '가스레인지에 불을 켜서 열을 가해요.',
  },
  ramen: {
    id: 'ramen',
    name: '라면+스프',
    emoji: '🍜',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    borderColor: '#d97706',
    actionText: '라면+스프 넣기',
    description: '꼬들꼬들한 면과 맛있는 분말스프를 넣어요.',
  },
};

export interface ResultMeta {
  type: ResultType;
  title: string;
  badgeText: string;
  badgeColor: string;
  message: string;
  failureReason: string;
  algorithmLesson: string;
  chefComment: string;
}

export const RESULT_METAS: Record<ResultType, ResultMeta> = {
  success: {
    type: 'success',
    title: '대성공! 최고의 라면 완성! 🎉',
    badgeText: '조리 성공 ⭐⭐⭐',
    badgeColor: '#10b981',
    message: '물이 보글보글 끓을 때 라면을 넣어 쫄깃쫄깃 맛있는 라면이 완성되었어요!',
    failureReason: '',
    algorithmLesson: '완벽해요! 컴퓨터에게 올바른 순서(냄비 ➔ 물 ➔ 불 ➔ 라면)대로 정확하게 명령을 내렸기 때문에 맛있는 라면이 만들어졌어요!',
    chefComment: '와아! 국물도 진하고 면발도 탱글탱글해! 친구는 최고의 알고리즘 마스터야!',
  },
  burned_chef: {
    type: 'burned_chef',
    title: '앗 뜨거워! 가스 폭발 사고! 🔥',
    badgeText: '조리 실패 💥',
    badgeColor: '#ef4444',
    message: '가스레인지에 냄비도 없는데 불부터 켜서 불꽃이 확 튀었어요!',
    failureReason: '1단계에서 아무것도 없는 상태로 불을 켰습니다 (규칙 A).',
    algorithmLesson: '컴퓨터는 시키는 순서대로만 작동해요! 냄비와 물이 준비되지 않은 상태에서 불을 켜면 큰 사고가 난답니다.',
    chefComment: '콜록콜록! 셰프 모자가 다 타버렸어요... 다음엔 냄비부터 먼저 올려주세요!',
  },
  burned_pot: {
    type: 'burned_pot',
    title: '불이야! 빈 냄비가 타버렸어요! 🚨',
    badgeText: '조리 실패 💥',
    badgeColor: '#ef4444',
    message: '물도 없는 빈 냄비에 불을 켜서 냄비가 까맣게 타버리고 화재경보기가 울렸어요!',
    failureReason: '냄비에 물을 붓기 전에 불부터 켰습니다 (규칙 B: 냄비 ➔ 불).',
    algorithmLesson: '순서가 바뀌면 위험해요! 불을 켜기 전에 반드시 냄비 안에 물이 들어있어야 안전하게 끓일 수 있어요.',
    chefComment: '위이이잉! 스프링클러에서 물이 쏟아져서 온 주방이 젖어버렸어요...',
  },
  burned_ramen: {
    type: 'burned_ramen',
    title: '이런! 라면이 시커멓게 탔어요! 💨',
    badgeText: '조리 실패 💥',
    badgeColor: '#ef4444',
    message: '냄비나 물도 없이 가스레인지 위에 라면을 올려 불을 켜서 라면이 다 타버렸어요!',
    failureReason: '냄비 없이 라면을 올린 뒤 불을 켰습니다 (규칙 C: 라면 ➔ 불).',
    algorithmLesson: '컴퓨터는 상황을 스스로 판단하지 못해요. 냄비 속에 물과 함께 넣지 않고 불을 켜면 라면이 그대로 타버립니다.',
    chefComment: '내 소중한 라면이 숯덩이가 되었어요... 냄비를 먼저 준비해 줘!',
  },
  wet_stove: {
    type: 'wet_stove',
    title: '치익...! 가스레인지가 젖었어요! 💧',
    badgeText: '조리 실패 💥',
    badgeColor: '#0ea5e9',
    message: '이런! 가스레인지가 젖어서 불이 켜지지 않아요!',
    failureReason: '냄비 없이 물을 먼저 부어 가스레인지가 젖었습니다 (규칙 D).',
    algorithmLesson: '물을 받으려면 먼저 그릇(냄비)이 있어야 해요! 순서가 어긋나면 다음 단계(불 켜기) 명령을 수행할 수 없어요.',
    chefComment: '점화 장치에서 틱! 틱! 소리만 나고 불이 안 켜져요. 가스레인지가 흠뻑 젖었거든요...',
  },
  spilled_ramen: {
    type: 'spilled_ramen',
    title: '으악! 조리대가 엉망이 되었어요! 🌊',
    badgeText: '조리 실패 💥',
    badgeColor: '#f97316',
    message: '이런! 불이 켜지지 않아요! 게다가 주방이 더러워졌어요.',
    failureReason: '냄비 없이 라면을 놓고 물을 쏟았습니다 (규칙 E).',
    algorithmLesson: '모든 재료는 담을 그릇(냄비)이 먼저 준비되어야 해요. 순서를 지키지 않으면 엉뚱한 결과가 발생해요!',
    chefComment: '조리대 위로 라면 스프 국물이 줄줄 흘러내려요... 으앙 청소해야 해!',
  },
  overcooked_ramen: {
    type: 'overcooked_ramen',
    title: '으잉? 라면이 퉁퉁 불어버렸어요! 🍜',
    badgeText: '조리 실패 💥',
    badgeColor: '#eab308',
    message: '이런! 라면이 퉁퉁 불어버렸어요!',
    failureReason: '물이 끓기 전에 찬물이나 마른 냄비에 라면을 먼저 넣었습니다 (규칙 F, G).',
    algorithmLesson: '맛있는 라면을 끓이려면 "물이 팔팔 끓은 뒤에 라면을 넣는" 정확한 순서가 꼭 필요해요!',
    chefComment: '면발이 떡처럼 퉁퉁 불어서 맛이 없어요... 물을 먼저 펄펄 끓여야 해요!',
  },
  boiling_water_only: {
    type: 'boiling_water_only',
    title: '어라? 맹물만 끓고 있어요! 💧',
    badgeText: '조리 실패 💥',
    badgeColor: '#0ea5e9',
    message: '이런! 냄비 안에는 끓는 물밖에 없어요!',
    failureReason: '가스레인지 위에 라면을 먼저 놓은 뒤 그 위로 냄비를 올렸습니다.',
    algorithmLesson: '순서가 어긋나면 냄비 밑바닥에 라면이 깔려버려요! 반드시 냄비 속에 물과 라면을 순서대로 넣어야 해요.',
    chefComment: '보글보글 끓는 물만 가득하고 면이 없어요... 라면이 냄비 밑바닥에 깔려있었군요!',
  },
};
