**All 15 questions of the official NIOS Terminal Exercise (Lesson 7), solved step by step.** Each final answer matches the NIOS answer key.

### Q1. Which of these patterns are arithmetic progressions? (i) 2, 5, 8, 12, 15, … (ii) −3, 0, 3, 6, 9, … (iii) 1, 2, 4, 8, 16, …

Check whether the difference between consecutive terms stays the same.

- (i) 5 − 2 = 3, 8 − 5 = 3, but 12 − 8 = 4. Not constant, so **not an AP**.
- (ii) 0 − (−3) = 3, 3 − 0 = 3, 6 − 3 = 3, 9 − 6 = 3. Constant, so **an AP** with d = 3.
- (iii) 2 − 1 = 1, 4 − 2 = 2. Not constant, so **not an AP**.

**Answer: only (ii) is an AP.**

### Q2. Write the nth term of: (i) 5, 9, 13, 17, … (ii) −7, −11, −15, −19, …

Use tₙ = a + (n − 1)d.

- (i) a = 5, d = 4. tₙ = 5 + (n − 1)4 = 5 + 4n − 4 = **4n + 1**.
- (ii) a = −7, d = −4. tₙ = −7 + (n − 1)(−4) = −7 − 4n + 4 = **−4n − 3**.

Check (i): n = 3 gives 13 ✔. Check (ii): n = 2 gives −11 ✔.

### Q3. The 4th term of an AP is three times its first term, and the 7th term exceeds twice the 3rd term by 1. Find the first term and the common difference.

- t₄ = 3t₁: a + 3d = 3a, so 3d = 2a … (1)
- t₇ = 2t₃ + 1: a + 6d = 2(a + 2d) + 1, so a + 6d = 2a + 4d + 1, giving 2d = a + 1 … (2)
- From (1), a = 3d/2. Put this in (2): 2d = 3d/2 + 1, so d/2 = 1 and **d = 2**.
- Then a = 3(2)/2 = **3**.

Check: AP is 3, 5, 7, 9, … t₄ = 9 = 3 × 3 ✔. t₇ = 15 and 2t₃ + 1 = 2(7) + 1 = 15 ✔.

**Answer: first term 3, common difference 2.**

### Q4. The 5th term of an AP is 23 and the 12th term is 37. Find the first term and the common difference.

- a + 4d = 23 … (1) and a + 11d = 37 … (2)
- (2) − (1): 7d = 14, so **d = 2**.
- a = 23 − 8 = **15**.

Check: t₁₂ = 15 + 22 = 37 ✔. **Answer: a = 15, d = 2.**

### Q5. The angles of a triangle are in AP. The smallest angle is one-third of the largest. Find the angles.

- Let the angles be (a − d), a, (a + d) with d > 0.
- Angle sum: 3a = 180°, so a = 60°.
- Smallest = (1/3) × largest: 60 − d = (60 + d)/3, so 180 − 3d = 60 + d, giving 4d = 120 and d = 30°.
- Angles: 30°, 60°, 90°.

Check: 30 + 60 + 90 = 180 ✔ and 30 = 90/3 ✔. **Answer: 30°, 60°, 90°.**

### Q6. Which term of the AP (i) 100, 95, 90, 85, … is −25? (ii) 1/4, 1/2, 3/4, 1, … is 25/4?

- (i) a = 100, d = −5. 100 + (n − 1)(−5) = −25, so (n − 1)(−5) = −125, n − 1 = 25, **n = 26**. It is the 26th term.
- (ii) a = 1/4, d = 1/4. 1/4 + (n − 1)(1/4) = 25/4. Multiply by 4: 1 + (n − 1) = 25, so **n = 25**. It is the 25th term.

### Q7. The nth term of a sequence is tₙ = a + bn. Show that it is an AP and find its first term and common difference.

- tₙ₊₁ = a + b(n + 1) = a + bn + b.
- tₙ₊₁ − tₙ = (a + bn + b) − (a + bn) = **b**, the same for every n. So the sequence is an AP.
- First term: t₁ = **a + b**. Common difference: **b**.

### Q8. If 7 times the 7th term of an AP equals 11 times the 11th term, show that the 18th term is zero.

- 7t₇ = 11t₁₁: 7(a + 6d) = 11(a + 10d).
- 7a + 42d = 11a + 110d, so −4a = 68d and a = −17d.
- t₁₈ = a + 17d = −17d + 17d = **0**. Proved.

### Q9. Each term of an AP (first term a, common difference d) is doubled. Is the new pattern an AP? If so, find its first term and common difference.

- Original: a, a + d, a + 2d, … Doubled: 2a, 2a + 2d, 2a + 4d, …
- Difference between consecutive terms: (2a + 2d) − 2a = 2d, and it stays 2d throughout.
- **Yes, it is an AP. First term 2a, common difference 2d.**

### Q10. k + 2, 4k − 6 and 3k − 2 are consecutive terms of an AP. Find k.

- For three consecutive AP terms, 2 × middle = first + last.
- 2(4k − 6) = (k + 2) + (3k − 2), so 8k − 12 = 4k, giving 4k = 12 and **k = 3**.

Check: terms 5, 6, 7, an AP with d = 1 ✔.

### Q11. How many terms are needed to get the given sum? (i) 1, 4, 7, 10, … for sum 715 (ii) −10, −7, −4, −1, … for sum 104

(i) a = 1, d = 3.
- Sₙ = n/2 [2(1) + (n − 1)3] = n/2 (3n − 1) = 715, so 3n² − n − 1430 = 0.
- D = 1 + 4 × 3 × 1430 = 17161 = 131². n = (1 + 131)/6 = 22 (the negative root is rejected).
- **22 terms.** Check: S₂₂ = 11 × (2 + 63) = 11 × 65 = 715 ✔.

(ii) a = −10, d = 3.
- Sₙ = n/2 [−20 + (n − 1)3] = n/2 (3n − 23) = 104, so 3n² − 23n − 208 = 0.
- D = 529 + 2496 = 3025 = 55². n = (23 + 55)/6 = 13 (the other root is negative).
- **13 terms.** Check: S₁₃ = 13/2 × (−20 + 36) = 13/2 × 16 = 104 ✔.

### Q12. Find the sum of the first 100 odd natural numbers.

- 1, 3, 5, … has a = 1, d = 2, n = 100.
- S₁₀₀ = 100/2 [2(1) + 99(2)] = 50 × 200 = **10,000**. (Shortcut: the sum of the first n odd numbers is n².)

### Q13. In an AP, a = 2 and the sum of the first five terms is one-fourth the sum of the next five terms. Find the 20th term.

- S₅ = 5/2 [2(2) + 4d] = 10 + 10d.
- The next five terms run from a + 5d to a + 9d. Their sum = 5/2 [(2 + 5d) + (2 + 9d)] = 10 + 35d.
- Condition: 10 + 10d = (10 + 35d)/4, so 40 + 40d = 10 + 35d, 5d = −30 and d = −6.
- t₂₀ = 2 + 19(−6) = 2 − 114 = **−112**.

Check: S₅ = 10 − 60 = −50 and next five sum = 10 − 210 = −200; −50 = −200/4 ✔.

> **Note for learners:** the NIOS book prints "show that its 20th term is −12". That is a misprint. The working above shows the correct value is **−112**. If this appears in your exam, show this working.

### Q14. The sum of the first n terms of an AP is Sₙ = 2n + 3n². Find the rth term.

- tᵣ = Sᵣ − Sᵣ₋₁ = (2r + 3r²) − [2(r − 1) + 3(r − 1)²].
- = 2r + 3r² − 2r + 2 − 3r² + 6r − 3 = **6r − 1**.

Check: t₁ = S₁ = 5 = 6(1) − 1 ✔.

### Q15. Find the sum of all 3-digit numbers that leave remainder 1 when divided by 4.

- These numbers are 101, 105, 109, …, 997 (a = 101, d = 4, last term l = 997).
- Number of terms: n = (997 − 101)/4 + 1 = 224 + 1 = 225.
- Sum = n/2 (a + l) = 225/2 × (101 + 997) = 225 × 549 = **1,23,525**.
