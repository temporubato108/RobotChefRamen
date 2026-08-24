import { CardType, KitchenState, ResultType, SimulationResult, SimulationStep } from '../types/cooking';
import { COOKING_CARDS, RESULT_METAS } from '../constants/recipeData';

/**
 * Creates the initial kitchen state before any cooking steps begin.
 */
export function createInitialKitchenState(): KitchenState {
  return {
    hasPotOnStove: false,
    isStoveWet: false,
    waterInPot: false,
    waterOnCounter: false,
    fireLit: false,
    isBoiling: false,
    ramenLocation: 'none',
    ramenState: 'none',
    isBurned: false,
    sprinklerTriggered: false,
    hasSmoke: false,
    chefMood: 'idle',
    actionNarration: '로봇 셰프가 요리할 준비를 마쳤어요. 레시피를 시작합니다!',
    statusNarration: '가스레인지가 깨끗하게 비어있어요.',
    isAborted: false,
  };
}

/**
 * Runs the physical step-by-step cooking simulation given the 4 selected cards.
 * Returns the timeline of KitchenState transitions, narrative text, sound cues, and final evaluation.
 */
export function simulateCooking(cards: CardType[]): SimulationResult {
  const steps: SimulationStep[] = [];
  let currentState: KitchenState = createInitialKitchenState();
  let resultType: ResultType = 'success';
  let isSuccess = false;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const stepNumber = i + 1;
    const cardMeta = COOKING_CARDS[card];

    // Clone state for next transition
    const nextState: KitchenState = { ...currentState };
    let soundType: SimulationStep['soundType'] = 'pot';

    // -------------------------------------------------------------
    // RULE A: First card is FIRE -> Instant catastrophe
    // -------------------------------------------------------------
    if (stepNumber === 1 && card === 'fire') {
      nextState.fireLit = true;
      nextState.isBurned = true;
      nextState.hasSmoke = true;
      nextState.chefMood = 'burned';
      nextState.actionNarration = '로봇 셰프가 빈 가스레인지에 불을 켰어요!';
      nextState.statusNarration = '앗 뜨거워! 가스 불꽃이 로봇 셰프의 얼굴로 확 튀어 모자가 반쯤 타버렸어요!';
      nextState.isAborted = true;

      soundType = 'sizzle';
      resultType = 'burned_chef';

      steps.push({
        stepNumber,
        card,
        cardName: cardMeta.name,
        kitchenState: nextState,
        soundType,
      });
      break; // Abort cooking immediately
    }

    // -------------------------------------------------------------
    // Handle specific card actions with current kitchen conditions
    // -------------------------------------------------------------
    switch (card) {
      case 'pot': {
        soundType = 'pot';
        nextState.hasPotOnStove = true;
        nextState.chefMood = 'cooking';
        if (nextState.ramenLocation === 'stove') {
          nextState.chefMood = 'surprised';
          nextState.actionNarration = '로봇 셰프가 가스레인지 위 라면 위로 냄비를 덜컥 올려놓았어요!';
          nextState.statusNarration = '냄비 밑에 네모난 생라면이 그대로 깔려버렸어요!';
        } else if (nextState.isStoveWet) {
          nextState.actionNarration = '로봇 셰프가 튼튼한 냄비를 가스레인지 위에 올려놓았어요.';
          nextState.statusNarration = '축축하게 젖은 가스레인지 위에 냄비가 놓였어요.';
        } else {
          nextState.actionNarration = '로봇 셰프가 튼튼한 냄비를 가스레인지 위에 올려놓았어요.';
          nextState.statusNarration = '냄비가 가스레인지 위에 안정적으로 자리를 잡았어요!';
        }
        break;
      }

      case 'water': {
        if (nextState.hasPotOnStove) {
          soundType = 'water';
          nextState.waterInPot = true;
          nextState.chefMood = 'cooking';
          if (nextState.ramenLocation === 'pot' && !nextState.fireLit) {
            nextState.ramenState = 'overcooked';
            nextState.actionNarration = '로봇 셰프가 냄비 안의 마른 라면 위로 물을 부었어요.';
            nextState.statusNarration = '찬물에 라면이 잠기며 면발이 서서히 불어나기 시작해요.';
          } else {
            nextState.actionNarration = '로봇 셰프가 냄비 안에 맑고 시원한 물을 부었어요.';
            nextState.statusNarration = '냄비에 물이 찰랑찰랑 채워졌어요!';
          }
          if (nextState.fireLit) {
            nextState.isBoiling = true;
            nextState.statusNarration = '뜨겁게 달궈진 냄비에 물을 붓자 치익 소리와 함께 물이 끓기 시작해요!';
          }
        } else {
          // No pot on stove! Water spills on counter / stove (Rule D, E)
          soundType = 'splash';
          nextState.isStoveWet = true;
          nextState.waterOnCounter = true;
          nextState.chefMood = 'surprised';

          // RULE E check: Ramen placed before pot
          if (nextState.ramenLocation === 'counter' || nextState.ramenLocation === 'stove') {
            nextState.ramenState = 'soggy_counter';
            nextState.actionNarration = '로봇 셰프가 냄비 없는 조리대 위 라면에 물을 콸콸 부었어요!';
            nextState.statusNarration = '으악! 조리대 위로 물이 쏟아지며 빨간 라면 국물이 사방으로 번져요!';
          } else {
            nextState.actionNarration = '로봇 셰프가 냄비도 없이 가스레인지 위에 물을 콸콸 부었어요!';
            nextState.statusNarration = '가스레인지와 조리대가 물에 흠뻑 젖어버렸어요!';
          }
        }
        break;
      }

      case 'fire': {
        // RULE E condition: If ramen was spilled on counter with water
        if (nextState.ramenState === 'soggy_counter') {
          soundType = 'wet_stove';
          nextState.fireLit = false;
          nextState.chefMood = 'panic';
          nextState.actionNarration = '로봇 셰프가 엉망이 된 조리대에서 불을 켜려고 했어요.';
          nextState.statusNarration = '조리대에 빨간 국물이 넘쳐흐르고 가스레인지가 젖어 불을 켤 수 없어요!';
          nextState.isAborted = true;
          resultType = 'spilled_ramen';
          break;
        }

        // RULE D check: If stove is wet, spark won't ignite
        if (nextState.isStoveWet) {
          soundType = 'wet_stove';
          nextState.fireLit = false;
          nextState.chefMood = 'panic';
          nextState.actionNarration = '로봇 셰프가 가스레인지 불을 켜려고 스위치를 돌렸어요.';
          nextState.statusNarration = '틱! 틱!... 치익! 가스레인지가 물에 젖어 불이 켜지지 않아요!';
          nextState.isAborted = true;
          resultType = 'wet_stove';
          break;
        }

        // Check if there is NO pot on stove but ramen is on stove (RULE C)
        if (!nextState.hasPotOnStove && (nextState.ramenLocation === 'stove' || nextState.ramenLocation === 'counter')) {
          soundType = 'alarm';
          nextState.fireLit = true;
          nextState.isBurned = true;
          nextState.hasSmoke = true;
          nextState.sprinklerTriggered = true;
          nextState.ramenState = 'burned';
          nextState.chefMood = 'panic';
          nextState.actionNarration = '로봇 셰프가 가스레인지 불을 켰어요!';
          nextState.statusNarration = '불이야! 냄비도 없이 가스레인지 위에 올려진 라면이 타올라요! 화재경보기가 울리고 천장에서 물이 쏟아져요!';
          nextState.isAborted = true;
          resultType = 'burned_ramen';
          break;
        }

        // RULE B check: Pot on stove, but NO water!
        if (nextState.hasPotOnStove && !nextState.waterInPot) {
          soundType = 'alarm';
          nextState.fireLit = true;
          nextState.isBurned = true;
          nextState.hasSmoke = true;
          nextState.sprinklerTriggered = true;
          nextState.chefMood = 'panic';
          if (nextState.ramenLocation === 'pot') {
            nextState.ramenState = 'burned';
            nextState.actionNarration = '로봇 셰프가 물 없는 냄비 속 라면에 불을 켰어요!';
            nextState.statusNarration = '물 없는 냄비 안에서 라면이 까맣게 타버렸어요! 화재경보기가 울리고 스프링클러가 작동합니다!';
            resultType = 'burned_ramen';
          } else {
            nextState.actionNarration = '로봇 셰프가 빈 냄비 아래로 불을 켰어요!';
            nextState.statusNarration = '냄비가 과열되어 까맣게 타며 검은 연기가 치솟아요! 화재경보기가 울리고 천장에서 물이 쏟아집니다!';
            resultType = 'burned_pot';
          }
          nextState.isAborted = true;
          break;
        }

        // Normal ignition (Pot + Water in Pot)
        soundType = 'boil';
        nextState.fireLit = true;
        nextState.isBoiling = true;
        if (nextState.ramenLocation === 'pot' && nextState.ramenState !== 'cooked') {
          nextState.ramenState = 'overcooked';
          nextState.chefMood = 'sad';
          nextState.actionNarration = '로봇 셰프가 뒤늦게 불을 켜 물을 끓이기 시작했어요.';
          nextState.statusNarration = '찬물 속에서 이미 불어버린 라면이 끓으며 퉁퉁 불어터졌어요!';
        } else {
          nextState.chefMood = 'happy';
          nextState.actionNarration = '로봇 셰프가 가스레인지 불을 켰어요!';
          nextState.statusNarration = '불이 켜지며 냄비 안의 물이 보글보글 끓어오르기 시작해요!';
        }
        break;
      }

      case 'ramen': {
        soundType = 'ramen';
        if (nextState.hasPotOnStove) {
          nextState.ramenLocation = 'pot';
          if (nextState.isBoiling) {
            // Boiling water -> Perfect timing!
            soundType = 'boil';
            nextState.ramenState = 'cooked';
            nextState.chefMood = 'happy';
            nextState.actionNarration = '로봇 셰프가 팔팔 끓는 물에 라면과 분말스프를 넣었어요!';
            nextState.statusNarration = '맛있는 냄새와 함께 면발이 꼬들꼬들 맛있게 익어갑니다!';
          } else if (nextState.waterInPot) {
            // Cold water -> Soggy ramen (Rule F)
            nextState.ramenState = 'overcooked';
            nextState.chefMood = 'sad';
            nextState.actionNarration = '로봇 셰프가 아직 끓지 않은 찬물에 라면을 넣었어요.';
            nextState.statusNarration = '물이 끓지 않아 면이 익지 않고 찬물 속에서 불어나기 시작해요.';
          } else {
            // Dry empty pot
            nextState.ramenState = 'raw';
            nextState.chefMood = 'cooking';
            nextState.actionNarration = '로봇 셰프가 물도 없는 빈 냄비에 라면을 먼저 넣었어요.';
            nextState.statusNarration = '마른 냄비 바닥에 라면과 스프가 놓여있어요.';
          }
        } else {
          // No pot! Placed on bare counter / stove
          nextState.ramenLocation = 'stove';
          nextState.ramenState = 'raw';
          nextState.chefMood = 'surprised';
          nextState.actionNarration = '로봇 셰프가 냄비도 없이 가스레인지 위에 라면을 올려놓았어요!';
          nextState.statusNarration = '라면이 냄비 없이 덩그러니 놓여있어요.';
        }
        break;
      }
    }

    // Push step record
    steps.push({
      stepNumber,
      card,
      cardName: cardMeta.name,
      kitchenState: nextState,
      soundType,
    });

    currentState = nextState;

    // If step triggered abort, stop simulation loop
    if (nextState.isAborted) {
      break;
    }
  }

  // -------------------------------------------------------------
  // Final Evaluation after all executed steps
  // -------------------------------------------------------------
  const finalState = steps[steps.length - 1].kitchenState;

  if (finalState.isAborted) {
    // resultType was already assigned inside switch (burned_chef, burned_pot, burned_ramen, wet_stove, spilled_ramen)
    isSuccess = false;
  } else {
    // Check non-aborted end states
    if (
      finalState.hasPotOnStove &&
      finalState.waterInPot &&
      finalState.fireLit &&
      finalState.isBoiling &&
      finalState.ramenLocation === 'pot' &&
      finalState.ramenState === 'cooked'
    ) {
      // RULE H: SUCCESS (pot -> water -> fire -> ramen)
      resultType = 'success';
      isSuccess = true;
      finalState.chefMood = 'happy';
    } else if (
      finalState.hasPotOnStove &&
      finalState.waterInPot &&
      finalState.fireLit &&
      finalState.isBoiling &&
      finalState.ramenLocation === 'stove'
    ) {
      // Ramen under pot: (ramen -> pot -> water -> fire) -> Only boiling water inside pot!
      resultType = 'boiling_water_only';
      isSuccess = false;
      finalState.chefMood = 'surprised';
    } else if (
      finalState.waterOnCounter &&
      (finalState.ramenLocation === 'stove' || finalState.ramenLocation === 'counter' || finalState.ramenState === 'soggy_counter')
    ) {
      // RULE E: Spilled ramen on counter
      resultType = 'spilled_ramen';
      isSuccess = false;
      finalState.chefMood = 'sad';
    } else if (finalState.ramenState === 'overcooked' || (finalState.ramenLocation === 'pot' && !finalState.isBoiling)) {
      // RULE F & G: Overcooked / Soggy ramen in cold water
      resultType = 'overcooked_ramen';
      isSuccess = false;
      finalState.chefMood = 'sad';
    } else if (finalState.isStoveWet) {
      resultType = 'wet_stove';
      isSuccess = false;
      finalState.chefMood = 'panic';
    } else {
      // Fallback
      resultType = 'overcooked_ramen';
      isSuccess = false;
      finalState.chefMood = 'sad';
    }
  }

  const meta = RESULT_METAS[resultType];

  return {
    recipeSequence: cards,
    steps,
    resultType,
    isSuccess,
    title: meta.title,
    message: meta.message,
    failureReason: meta.failureReason,
    algorithmLesson: meta.algorithmLesson,
    chefComment: meta.chefComment,
    finalKitchenState: finalState,
  };
}
