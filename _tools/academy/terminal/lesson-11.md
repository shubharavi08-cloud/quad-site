**All 9 questions of the official NIOS Terminal Exercise (Lesson 11), with complete proofs.** These are all "prove that" questions, and the NIOS book gives no answer key for them. Each proof below names the congruence rule it uses.

Congruence rules:
- **SAS:** two sides and the angle between them
- **ASA / AAS:** two angles and a side
- **SSS:** three sides
- **RHS:** right angle, hypotenuse and one side
- **CPCT:** once two triangles are congruent, their corresponding parts are equal

### Q1. AB and CD bisect each other at O (Fig. 11.50). Prove that CA = BD.
In ΔAOC and ΔBOD:
- OA = OB (O is the midpoint of AB)
- OC = OD (O is the midpoint of CD)
- ∠AOC = ∠BOD (vertically opposite angles)
- So ΔAOC ≅ ΔBOD (**SAS**), and **CA = BD** (CPCT).

### Q2. In ΔABC, the median AD is perpendicular to BC. Prove that the triangle is isosceles.
In ΔABD and ΔACD:
- BD = DC (AD is a median)
- ∠ADB = ∠ADC = 90° (AD ⊥ BC)
- AD = AD (common side)
- So ΔABD ≅ ΔACD (**SAS**), and AB = AC (CPCT). **ΔABC is isosceles.**

### Q3. In Fig. 11.51, BC = CE, AB = DE, ∠B = 60° and ∠D = 90°. Prove that ΔABC ≅ ΔCDE.

> **Note:** the text prints "∠ACE = 30°", but in the figure the 30° is marked at C beside side BC, which is ∠ACB. The proof below uses ∠ACB = 30°, as the figure shows.

- In ΔABC: ∠BAC = 180° − 60° − 30° = 90°. So both triangles are right-angled: at A and at D.
- Hypotenuse BC = hypotenuse CE (given)
- Side AB = side DE (given)
- So ΔABC ≅ ΔEDC (**RHS**), with A ↔ D, B ↔ E and C ↔ C. **Proved.**

### Q4. In Fig. 11.52, AB = PQ, BC = QR and altitude AD = altitude PS. Prove that ΔABC ≅ ΔPQR.
Step 1. In right triangles ΔABD and ΔPQS:
- Hypotenuse AB = PQ and side AD = PS
- So ΔABD ≅ ΔPQS (**RHS**), and ∠B = ∠Q (CPCT).

Step 2. In ΔABC and ΔPQR:
- AB = PQ, ∠B = ∠Q and BC = QR
- So **ΔABC ≅ ΔPQR (SAS)**.

### Q5. In a right triangle, one acute angle is 30°. Prove that the hypotenuse is twice the side opposite the 30° angle.
Let ΔABC have ∠B = 90° and ∠C = 30°, so ∠A = 60°. The side opposite 30° is AB.

- Extend AB to D so that BD = AB. Join CD.
- In ΔABC and ΔDBC: AB = DB, ∠ABC = ∠DBC = 90°, and BC is common. So ΔABC ≅ ΔDBC (**SAS**).
- From this, AC = DC and ∠D = ∠A = 60° (CPCT).
- In ΔACD, ∠A = ∠D = 60°, so ∠ACD = 60°. The triangle is equilateral.
- So AC = AD = AB + BD = 2AB. **The hypotenuse is twice the side opposite 30°. Proved.**

### Q6. AB and CD intersect at O, where O is the midpoint of AB and AC ∥ DB. Prove that O is also the midpoint of CD.
In ΔAOC and ΔBOD:
- OA = OB (given)
- ∠AOC = ∠BOD (vertically opposite angles)
- ∠OAC = ∠OBD (alternate angles, since AC ∥ DB)
- So ΔAOC ≅ ΔBOD (**ASA**), and OC = OD (CPCT). **O is the midpoint of CD.**

### Q7. In quadrilateral ABCD, AB is the longest side and DC the shortest. Prove that ∠C > ∠A and ∠D > ∠B.
Rule used: in a triangle, the longer side has the larger angle opposite it.

To show ∠C > ∠A, join AC.
- In ΔABC, AB > BC, so ∠BCA > ∠BAC …(1)
- In ΔACD, AD > DC, so ∠DCA > ∠DAC …(2)
- Add (1) and (2): ∠BCA + ∠DCA > ∠BAC + ∠DAC. That is, **∠C > ∠A**.

To show ∠D > ∠B, join BD.
- In ΔABD, AB > AD, so ∠ADB > ∠ABD …(3)
- In ΔBCD, BC > DC, so ∠BDC > ∠DBC …(4)
- Add (3) and (4): **∠D > ∠B**. Proved.

### Q8. ABC is isosceles with AB = AC, and AD is the altitude to BC. Prove that BD = DC.
In right triangles ΔABD and ΔACD:
- Hypotenuse AB = AC (given)
- AD = AD (common side)
- ∠ADB = ∠ADC = 90°
- So ΔABD ≅ ΔACD (**RHS**), and **BD = DC** (CPCT).

### Q9. Prove that the medians to the equal sides of an isosceles triangle are equal.
Let AB = AC. Let D be the midpoint of AB and E the midpoint of AC. The medians are CD and BE.

In ΔDBC and ΔECB:
- BD = ½AB = ½AC = CE
- ∠DBC = ∠ECB (the angles opposite the equal sides AB and AC are equal)
- BC = CB (common side)
- So ΔDBC ≅ ΔECB (**SAS**), and **CD = BE** (CPCT). Proved.
