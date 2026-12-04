**All 15 questions of the official NIOS Terminal Exercise (Lesson 14), solved step by step.** Every answer was checked by calculation. Two places need care: in Q3(ii) the key leaves out a pair that is similar, and the statement printed in Q13 doesn't match its figure. Both are marked below.

Facts used:
- **Basic Proportionality Theorem (BPT):** a line parallel to one side of a triangle divides the other two sides in the same ratio. The **converse** is also true: if a line divides two sides in the same ratio, it is parallel to the third side.
- **Angle bisector theorem:** the bisector of an angle divides the opposite side in the ratio of the other two sides.
- The ratio of the areas of similar triangles = (ratio of their corresponding sides)². The same holds for corresponding altitudes and perimeters.
- **Baudhayan–Pythagoras theorem**, and its converse.

### Q1. Write the criteria for the similarity of two polygons.
Two polygons with the same number of sides are similar if **(i) their corresponding angles are equal, and (ii) their corresponding sides are in the same ratio (proportional)**. Both conditions are needed. For example, a square and a rectangle have equal angles but are not similar.

### Q2. List the criteria for the similarity of two triangles.
- **AAA (or AA):** the corresponding angles are equal. (If two pairs of angles are equal, the third pair must also be equal.)
- **SSS:** the three pairs of corresponding sides are in the same ratio.
- **SAS:** two pairs of sides are in the same ratio, and the angles between them are equal.

### Q3. In which cases are ΔABC and ΔPQR similar?
- (i) ∠A = ∠P = 40°, ∠B = ∠Q = 60°, ∠C = ∠R = 80° → **similar (AAA)**
- (ii) The angles of ΔABC are 50°, 70°, 60°. The angles of ΔPQR are 50°, 60°, 70°. The same three angles appear, so the triangles **are similar (AAA)**, with A ↔ P, B ↔ R, C ↔ Q.

  > **Note:** the NIOS key gives only (i) and (iii). Case (ii) is also similar; the matching is just in a different order (ΔABC ~ ΔPRQ). It is not "ΔABC ~ ΔPQR" in that letter order.

- (iii) PQ/AB = 5/2.5 = 2, QR/BC = 9/4.5 = 2, RP/CA = 7/3.5 = 2 → **similar (SSS)**
- (iv) The sides are not in one common ratio (for example, 3/4.5 ≠ 5/6) → **not similar**
- **NIOS answer: (i) and (iii).** As explained above, (ii) is similar as well.

### Q4. In Fig. 14.35, DE ∥ BC, AD = 3 cm, AE = 4.5 cm, DB = 4 cm. Find CE.
- By BPT: AD/DB = AE/EC → 3/4 = 4.5/CE → CE = 4.5 × 4/3 = **6 cm**

### Q5. In Fig. 14.36, DE ∥ AC, AD = 3 cm, DB = 2 cm, BE = 3 cm, EC = x. Find x.
- By BPT in ΔBAC: BD/DA = BE/EC → 2/3 = 3/x → **x = 4.5 cm**

### Q6. In Fig. 14.37, AD = 5, DB = 3, AE = 2.5, EC = 1.5 (cm). Is DE ∥ BC?
- AD/DB = 5/3 and AE/EC = 2.5/1.5 = 5/3. The ratios are equal.
- **Yes, DE ∥ BC** (converse of BPT).

### Q7. In Fig. 14.38, AD bisects ∠A, AB = 3.75 cm, BD = 2.5 cm, DC = 3 cm. Find AC = x.
- Angle bisector theorem: AB/AC = BD/DC → 3.75/x = 2.5/3 → x = 3.75 × 3/2.5 = **4.5 cm**

### Q8. Two similar triangles have perimeters 12 cm and 18 cm. Find the ratio of their areas.
- Ratio of sides = 12 : 18 = 2 : 3, so the ratio of areas = 2² : 3² = **4 : 9**

### Q9. Corresponding altitudes of two similar triangles are 2.5 cm and 3.5 cm. Find the ratio of their areas.
- (2.5/3.5)² = (5/7)² = **25 : 49**

### Q10. Which of these are right triangles?
- (i) 5² + 12² = 25 + 144 = 169 = 13² → **right triangle**
- (ii) 8² + 6² = 64 + 36 = 100 = 10² → **right triangle**
- (iii) 5² + 6² = 61, but 10² = 100 → **not** a right triangle
- (iv) The sides are 25, 24 and 7 (the book misprints this as "7 = 13 cm"). 7² + 24² = 49 + 576 = 625 = 25² → **right triangle**
- (v) (a² − b²)² + (2ab)² = a⁴ − 2a²b² + b⁴ + 4a²b² = (a² + b²)² → **right triangle**
- **Answer: (i), (ii), (iv) and (v)**

### Q11. Find the area of an equilateral triangle with side 2a.
- Height = √[(2a)² − a²] = √3·a
- Area = ½ × 2a × √3·a = **√3·a²**

### Q12. Two poles 12 m and 17 m tall stand 12 m apart. Find the distance between their tops.
- The difference in height is 17 − 12 = 5 m, and the horizontal gap is 12 m.
- Distance = √(12² + 5²) = √169 = **13 m**

### Q13. In Fig. 14.39 (∠ABC is obtuse, D lies on CB extended, AD ⊥ DC), prove the relation between the sides.

> **Note (misprint):** the book prints "AB² = AC² + BC² + 2BC·CD" and calls the figure "Fig. 13.39". For the figure as drawn, the correct result is **AC² = AB² + BC² + 2·BC·BD**. AC is the side opposite the obtuse angle, so it is the longest side.

**Proof.**
- In right ΔADC: AC² = AD² + DC² = AD² + (DB + BC)² = AD² + DB² + BC² + 2·BC·DB
- In right ΔADB: AD² + DB² = AB²
- So **AC² = AB² + BC² + 2·BC·BD**. Proved.

### Q14. A ladder reaches 8 m up a wall, and its foot is 6 m from the wall. Find its length.
- √(8² + 6²) = √100 = **10 m**

### Q15. In an equilateral triangle, show that 3 × (side)² = 4 × (median)².
- Let the side be a. The median is also the altitude, and it cuts the base in half.
- m² = a² − (a/2)² = 3a²/4
- So 4m² = 3a², that is, **3 × side² = 4 × median²**. Proved.
