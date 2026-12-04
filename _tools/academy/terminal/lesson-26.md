**All 10 questions of the official NIOS Terminal Exercise (Lesson 26), solved step by step.** Every probability was checked by listing all 36 dice outcomes on a computer.

The NIOS answer key is wrong in three places, each marked below:
- **Q1(ii):** False, not True
- **Q4(ii):** 35/36, not 1
- **Q4(iv):** 35/36, not 1

Facts used:
- P(E) = (number of favourable outcomes) ÷ (total number of outcomes)
- 0 ≤ P(E) ≤ 1, and P(not E) = 1 − P(E)
- Two dice give 6 × 6 = 36 equally likely outcomes. Two coins give 4: HH, HT, TH, TT.

### Q1. True or False?
- (i) A probability can be 1.01 → **F** (it can never be more than 1)
- (ii) If P(E) = 0.08, then P(not E) = 0.02 → **F**. P(not E) = 1 − 0.08 = **0.92**

  > **Note:** the NIOS key prints "T" for (ii). That is wrong: 0.08 + 0.02 = 0.10, not 1.

- (iii) The probability of an impossible event is 1 → **F** (it is 0)
- (iv) 0 ≤ P(E) ≤ 1 → **T**
- (v) P(not E) = 1 + P(E) → **F** (it is 1 − P(E))

### Q2. What is the probability of drawing a red face card from 52 cards?
- The red face cards are the J, Q and K of hearts and of diamonds: 6 cards.
- P = 6/52 = **3/26**

### Q3. Two coins are tossed. What is the probability of at least one head?
- P(no head) = P(TT) = 1/4, so P(at least one head) = 1 − 1/4 = **3/4**

### Q4. A die is thrown twice (36 outcomes). Find the probability that the sum is:
- (i) greater than 12 → it can't happen → **0**
- (ii) less than 12 → every outcome except (6, 6) → **35/36**
- (iii) greater than 11 → only (6, 6) → **1/36**
- (iv) greater than 2 → every outcome except (1, 1) → **35/36**

  > **Note:** the NIOS key prints **1** for (ii) and (iv). Both are wrong. The sum can be exactly 12 (a double six), which is not less than 12. The sum can be exactly 2 (a double one), which is not greater than 2. The correct answers are **35/36** each.

### Q5. Same dice. What is the probability that the product is 12?
- (2, 6), (6, 2), (3, 4), (4, 3) → 4 outcomes → 4/36 = **1/9**

### Q6. Same dice. What is the probability that the difference is 2?
- (1, 3), (3, 1), (2, 4), (4, 2), (3, 5), (5, 3), (4, 6), (6, 4) → 8 outcomes → 8/36 = **2/9**

### Q7. A bag has 15 red balls and some green balls. P(green) = 1/6. Find the number of green balls.
- g/(15 + g) = 1/6 → 6g = 15 + g → 5g = 15 → **g = 3**

### Q8. Which can't be a probability?
- −1.01 is negative → **(B)**

### Q9. Two dice are thrown. What is P(sum = 2)?
- Only (1, 1) → **1/36 (C)**

### Q10. Two coins are tossed. What is P(one head and one tail)?
- HT and TH → 2/4 = **1/2 (C)**
