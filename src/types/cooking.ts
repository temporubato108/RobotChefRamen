export type CardType = 'pot' | 'water' | 'fire' | 'ramen';

export type ScreenType = 'title' | 'situation' | 'select' | 'execute' | 'result';

export type ResultType =
  | 'success'            // 대성공 (완벽한 라면)
  | 'burned_chef'        // 규칙 A: 1단계 불 -> 셰프 불탐
  | 'burned_pot'         // 규칙 B: 냄비 -> 불 -> 물 없는 냄비 화재
  | 'burned_ramen'       // 규칙 C: 라면 -> 불 -> 라면 직화 화재
  | 'wet_stove'          // 규칙 D: 물 먼저 붓고 불 켬 -> 가스레인지 침수로 점화 불가
  | 'spilled_ramen'      // 규칙 E: 라면 먼저 두고 물 쏟음 -> 조리대 홍수
  | 'overcooked_ramen'   // 규칙 F, G: 찬물/건라면에 나중에 가열 -> 퉁퉁 불은 라면
  | 'boiling_water_only'; // 라면 -> 냄비 -> 물 -> 불: 냄비 안에는 끓는 물밖에 없음!

export type ChefMood =
  | 'idle'
  | 'cooking'
  | 'happy'
  | 'surprised'
  | 'panic'
  | 'burned'
  | 'sad';

export interface CardMeta {
  id: CardType;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  borderColor: string;
  actionText: string;
  description: string;
}

export interface KitchenState {
  hasPotOnStove: boolean;
  isStoveWet: boolean;
  waterInPot: boolean;
  waterOnCounter: boolean;
  fireLit: boolean;
  isBoiling: boolean;
  ramenLocation: 'none' | 'pot' | 'stove' | 'counter';
  ramenState: 'none' | 'raw' | 'cooked' | 'overcooked' | 'burned' | 'soggy_counter';
  isBurned: boolean;
  sprinklerTriggered: boolean;
  hasSmoke: boolean;
  chefMood: ChefMood;
  actionNarration: string;
  statusNarration: string;
  isAborted: boolean;
  soupPacketVisible?: boolean;
}

export interface SimulationStep {
  stepNumber: number;
  card: CardType;
  cardName: string;
  kitchenState: KitchenState;
  soundType:
    | 'pot'
    | 'water'
    | 'fire'
    | 'ramen'
    | 'boil'
    | 'sizzle'
    | 'alarm'
    | 'splash'
    | 'spark_fail'
    | 'wet_stove'
    | 'explosion'
    | 'success_fanfare'
    | 'error_buzz';
}

export interface SimulationResult {
  recipeSequence: CardType[];
  steps: SimulationStep[];
  resultType: ResultType;
  isSuccess: boolean;
  title: string;
  message: string;
  failureReason?: string;
  algorithmLesson: string;
  chefComment: string;
  finalKitchenState: KitchenState;
}
