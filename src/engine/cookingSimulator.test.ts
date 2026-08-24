import { simulateCooking } from './cookingSimulator';
import { CardType, ResultType } from '../types/cooking';

// Generate all 24 permutations of 4 cards
function getPermutations<T>(arr: T[]): T[][] {
  if (arr.length <= 1) return [arr];
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const perms = getPermutations(remaining);
    for (const p of perms) {
      result.push([current, ...p]);
    }
  }
  return result;
}

const cards: CardType[] = ['pot', 'water', 'fire', 'ramen'];
const allPermutations = getPermutations(cards);

console.log(`\n======================================================`);
console.log(`1. Testing all 24 Recipe Permutations ($4!=24)`);
console.log(`======================================================`);

const resultStats: Record<string, number> = {};

for (const seq of allPermutations) {
  const sim = simulateCooking(seq);
  console.log(`${seq.join(' -> ').padEnd(30)} ===> [${sim.resultType}] (Success: ${sim.isSuccess}, Steps: ${sim.steps.length})`);
  resultStats[sim.resultType] = (resultStats[sim.resultType] || 0) + 1;
}

console.log('\n--- Simulation Summary ---');
console.table(resultStats);

console.log(`\n======================================================`);
console.log(`2. Explicit Verification of 13 Designated Sequences`);
console.log(`======================================================`);

const explicitTests: { seq: CardType[]; expectedResult: ResultType; expectedSuccess: boolean; desc: string }[] = [
  {
    seq: ['pot', 'water', 'fire', 'ramen'],
    expectedResult: 'success',
    expectedSuccess: true,
    desc: '1. pot -> water -> fire -> ramen (정답 / 대성공)',
  },
  {
    seq: ['pot', 'fire', 'water', 'ramen'],
    expectedResult: 'burned_pot',
    expectedSuccess: false,
    desc: '2. pot -> fire -> water -> ramen (빈 냄비 과열 화재)',
  },
  {
    seq: ['pot', 'water', 'ramen', 'fire'],
    expectedResult: 'overcooked_ramen',
    expectedSuccess: false,
    desc: '3. pot -> water -> ramen -> fire (찬물에 불은 라면)',
  },
  {
    seq: ['pot', 'ramen', 'water', 'fire'],
    expectedResult: 'overcooked_ramen',
    expectedSuccess: false,
    desc: '4. pot -> ramen -> water -> fire (마른 냄비/찬물에 불은 라면)',
  },
  {
    seq: ['pot', 'ramen', 'fire', 'water'],
    expectedResult: 'burned_ramen',
    expectedSuccess: false,
    desc: '5. pot -> ramen -> fire -> water (물 없는 냄비 속 라면 화재)',
  },
  {
    seq: ['fire', 'pot', 'water', 'ramen'],
    expectedResult: 'burned_chef',
    expectedSuccess: false,
    desc: '6. fire -> pot -> water -> ramen (첫 단계 불 점화 사고)',
  },
  {
    seq: ['water', 'fire', 'pot', 'ramen'],
    expectedResult: 'wet_stove',
    expectedSuccess: false,
    desc: '7. water -> fire -> pot -> ramen (가스레인지 침수로 점화 불가)',
  },
  {
    seq: ['water', 'pot', 'fire', 'ramen'],
    expectedResult: 'wet_stove',
    expectedSuccess: false,
    desc: '8. water -> pot -> fire -> ramen (가스레인지 침수로 점화 불가)',
  },
  {
    seq: ['ramen', 'fire', 'pot', 'water'],
    expectedResult: 'burned_ramen',
    expectedSuccess: false,
    desc: '9. ramen -> fire -> pot -> water (가스레인지 위 라면 직화 화재)',
  },
  {
    seq: ['ramen', 'water', 'fire', 'pot'],
    expectedResult: 'spilled_ramen',
    expectedSuccess: false,
    desc: '10. ramen -> water -> fire -> pot (조리대 국물 범벅)',
  },
  {
    seq: ['ramen', 'water', 'pot', 'fire'],
    expectedResult: 'spilled_ramen',
    expectedSuccess: false,
    desc: '11. ramen -> water -> pot -> fire (조리대 국물 범벅)',
  },
  {
    seq: ['ramen', 'pot', 'water', 'fire'],
    expectedResult: 'boiling_water_only',
    expectedSuccess: false,
    desc: '12. ramen -> pot -> water -> fire (이런! 냄비 안에는 끓는 물밖에 없어요!)',
  },
  {
    seq: ['ramen', 'pot', 'fire', 'water'],
    expectedResult: 'burned_pot',
    expectedSuccess: false,
    desc: '13. ramen -> pot -> fire -> water (물 없는 냄비 가열 화재)',
  },
];

let failedCount = 0;

for (const test of explicitTests) {
  const sim = simulateCooking(test.seq);
  const isMatch = sim.resultType === test.expectedResult && sim.isSuccess === test.expectedSuccess;
  if (isMatch) {
    console.log(`[PASS] ${test.desc} ==> ${sim.resultType}`);
  } else {
    console.error(`[FAIL] ${test.desc} ==> Expected ${test.expectedResult} (${test.expectedSuccess}), Got ${sim.resultType} (${sim.isSuccess})`);
    failedCount++;
  }
}

if (failedCount > 0) {
  console.error(`\n❌ ${failedCount} explicit test(s) failed!`);
  process.exit(1);
} else {
  console.log(`\n🎉 All 13 designated explicit tests passed with 100% accuracy!`);
}
