**All 26 questions of the official NIOS Terminal Exercise (Lesson 22), solved step by step.** Every answer was checked by calculation. Every identity was also tested numerically at several angles.

> **Q9 is not a true identity as printed in the book.** It is marked below.

Basic facts used:
- sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ
- tan θ = sin θ/cos θ, cot θ = cos θ/sin θ, sec θ = 1/cos θ, cosec θ = 1/sin θ
- sin(90° − A) = cos A, cos(90° − A) = sin A, tan(90° − A) = cot A, sec(90° − A) = cosec A

### Q1. sin A = 4/5. Find cos A and tan A.
- Draw a right triangle with opposite side = 4 and hypotenuse = 5. Then the adjacent side = √(25 − 16) = 3.
- **cos A = 3/5, tan A = 4/3**

### Q2. tan A = 20/21. Find cosec A and sec A.
- Opposite = 20 and adjacent = 21, so the hypotenuse = √(400 + 441) = 29.
- **cosec A = 29/20, sec A = 29/21**

### Q3. cot θ = 3/4. Find sin θ + cos θ.
- Adjacent = 3 and opposite = 4, so the hypotenuse = 5. sin θ = 4/5 and cos θ = 3/5.
- sin θ + cos θ = **7/5**

### Q4. sec θ = m/n. Find sin θ and tan θ.
- Hypotenuse = m and adjacent = n, so the opposite side = √(m² − n²).
- **sin θ = √(m² − n²)/m, tan θ = √(m² − n²)/n**

### Q5. cos θ = 3/5. Find (sin θ tan θ − 1)/(2tan²θ).
- sin θ = 4/5 and tan θ = 4/3
- Numerator = (4/5)(4/3) − 1 = 16/15 − 1 = 1/15. Denominator = 2 × 16/9 = 32/9
- Value = (1/15) × (9/32) = **3/160**

### Q6. sec θ = 5/4. Find tan θ/(1 + tan θ).
- tan θ = √(25/16 − 1) = 3/4 → (3/4)/(7/4) = **3/7**

### Q7. tan A = 1 and tan B = √3. Find cos A cos B − sin A sin B.
- A = 45° and B = 60°
- (1/√2)(1/2) − (1/√2)(√3/2) = **(1 − √3)/(2√2)**

### Q8. Prove (sec θ + tan θ)(1 − sin θ) = cos θ.
- LHS = [(1 + sin θ)/cos θ](1 − sin θ) = (1 − sin²θ)/cos θ = cos²θ/cos θ = **cos θ** ✓

### Q9. "cot θ/(1 − tan θ) = cosec θ/sec θ"

> **Note (misprint):** this is **not** an identity. The right side simplifies to cosec θ/sec θ = cos θ/sin θ = cot θ, so the statement would need 1 − tan θ = 1, which is false. Check at θ = 30°: the left side is √3/(1 − 1/√3) ≈ 4.10, but the right side is √3 ≈ 1.73. What *is* true is **cosec θ/sec θ = cot θ**. Learners should not try to "prove" the printed version.

### Q10. Prove (1 − cos θ)/(1 + cos θ) = (cosec θ − cot θ)².
- RHS = [(1 − cos θ)/sin θ]² = (1 − cos θ)²/(1 − cos²θ) = (1 − cos θ)²/[(1 − cos θ)(1 + cos θ)] = **(1 − cos θ)/(1 + cos θ)** ✓

### Q11. Prove (tan θ + sin θ)/(tan θ − sin θ) = (sec θ + 1)/(sec θ − 1).
- Take sin θ out of the top and bottom of the LHS: sin θ(sec θ + 1)/[sin θ(sec θ − 1)] = **(sec θ + 1)/(sec θ − 1)** ✓ (using tan θ = sin θ sec θ)

### Q12. Prove (tan A + cot B)/(cot A + tan B) = tan A cot B.
- Write cot A = 1/tan A and tan B = 1/cot B. The denominator becomes (cot B + tan A)/(tan A cot B).
- So LHS = (tan A + cot B) × tan A cot B/(tan A + cot B) = **tan A cot B** ✓

### Q13. Prove √[(1 + cos A)/(1 − cos A)] = cosec A + cot A.
- Multiply inside the root by (1 + cos A)/(1 + cos A): √[(1 + cos A)²/sin²A] = (1 + cos A)/sin A = **cosec A + cot A** ✓

### Q14. Prove √[(cosec A + 1)/(cosec A − 1)] = cos A/(1 − sin A).
- Multiply the top and bottom of the fraction by sin A: (1 + sin A)/(1 − sin A).
- Multiply by (1 − sin A)/(1 − sin A): √[(1 − sin²A)/(1 − sin A)²] = **cos A/(1 − sin A)** ✓

### Q15. Prove sin³A − cos³A = (sin A − cos A)(1 + sin A cos A).
- a³ − b³ = (a − b)(a² + ab + b²), and sin²A + cos²A = 1 → **(sin A − cos A)(1 + sin A cos A)** ✓

### Q16. Prove cos A/(1 − tan A) + sin A/(1 − cot A) = cos A + sin A.
- First term = cos²A/(cos A − sin A). Second term = sin²A/(sin A − cos A) = −sin²A/(cos A − sin A).
- Sum = (cos²A − sin²A)/(cos A − sin A) = **cos A + sin A** ✓

### Q17. Prove √[(sec A − 1)/(sec A + 1)] + √[(sec A + 1)/(sec A − 1)] = 2 cosec A.
- Put both over a common denominator: [(sec A − 1) + (sec A + 1)]/√(sec²A − 1) = 2 sec A/tan A = 2/sin A = **2 cosec A** ✓

### Q18. Prove (cosec A − sin A)(sec A − cos A) = 1/(tan A + cot A).
- LHS = (cos²A/sin A)(sin²A/cos A) = sin A cos A
- RHS = 1/[(sin²A + cos²A)/(sin A cos A)] = sin A cos A ✓

### Q19. Prove (1 + cot θ − cosec θ)(1 + tan θ + sec θ) = 2.
- = [(sin θ + cos θ − 1)/sin θ] × [(cos θ + sin θ + 1)/cos θ]
- The top is a difference of squares: (sin θ + cos θ)² − 1 = 2 sin θ cos θ
- So the expression = 2 sin θ cos θ/(sin θ cos θ) = **2** ✓

### Q20. Prove 2(sin⁶θ + cos⁶θ) − 3(sin⁴θ + cos⁴θ) + 1 = 0.
- sin⁶θ + cos⁶θ = 1 − 3s²c², where s = sin θ and c = cos θ
- sin⁴θ + cos⁴θ = 1 − 2s²c²
- 2(1 − 3s²c²) − 3(1 − 2s²c²) + 1 = 2 − 6s²c² − 3 + 6s²c² + 1 = **0** ✓

### Q21. sec θ + tan θ = p. Show that sin θ = (p² − 1)/(p² + 1).
- (sec θ + tan θ)(sec θ − tan θ) = sec²θ − tan²θ = 1, so sec θ − tan θ = 1/p
- Adding and subtracting: sec θ = (p² + 1)/(2p) and tan θ = (p² − 1)/(2p)
- sin θ = tan θ/sec θ = **(p² − 1)/(p² + 1)** ✓

### Q22. Prove cos(90° − A)/[1 + sin(90° − A)] + [1 + sin(90° − A)]/cos(90° − A) = 2 sec(90° − A).
- This becomes sin A/(1 + cos A) + (1 + cos A)/sin A = [sin²A + (1 + cos A)²]/[sin A(1 + cos A)]
- The top = sin²A + 1 + 2cos A + cos²A = 2(1 + cos A). So the expression = 2/sin A = 2 cosec A = **2 sec(90° − A)** ✓

### Q23. Prove sin(90° − A) cos(90° − A)/tan A = sin²(90° − A).
- = cos A sin A/(sin A/cos A) = cos²A = **sin²(90° − A)** ✓

### Q24. tan θ = 3/4 and θ + α = 90°. Find cot α.
- cot α = cot(90° − θ) = tan θ = **3/4**

### Q25. cos(2θ + 54°) = sin θ, and (2θ + 54°) is acute. Find θ.
- sin θ = cos(90° − θ), so 2θ + 54° = 90° − θ → 3θ = 36° → **θ = 12°**

### Q26. sec Q = cosec P, with P and Q acute. Show that P + Q = 90°.
- cosec P = sec(90° − P), so sec Q = sec(90° − P). Both angles are acute, so Q = 90° − P → **P + Q = 90°** ✓
