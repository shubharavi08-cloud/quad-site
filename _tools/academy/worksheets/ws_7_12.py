from sympy import *
from engine import render
from ws_1_6 import P
R = Rational
n_ = symbols('n')

def L7():
    q = []
    q.append(('e', 'Write the next two terms of the AP: 3, 7, 11, …', '15, 19'))
    q.append(('e', 'Find the common difference of 20, 17, 14, …', '−3'))
    q.append(('e', 'Is 2, 4, 8, 16 an AP? Why?', 'No — the differences (2, 4, 8) are not equal'))
    q.append(('e', 'Find the 10th term of 5, 9, 13, …', str(5 + 9*4)))
    q.append(('e', 'Find the 15th term of 2, −1, −4, …', str(2 + 14*(-3)).replace('-', '−')))
    t = solve(3 + (n_-1)*4 - 83, n_)[0]; q.append(('m', 'Which term of 3, 7, 11, … is 83?', f'{t}st term' if t%10==1 and t!=11 else f'{t}th term'))
    d = R(38-8, 10); q.append(('m', 'The 1st term of an AP is 8 and the 11th term is 38. Find d.', f'd = {d}'))
    a_, d_ = symbols('a d'); s = solve([a_+3*d_-14, a_+8*d_-29], [a_, d_])
    q.append(('m', 'The 4th term is 14 and the 9th term is 29. Find a and d.', f'a = {s[a_]}, d = {s[d_]}'))
    q.append(('m', 'Find the sum of the first 20 terms of 1, 4, 7, …', str(R(20, 2)*(2*1 + 19*3))))
    q.append(('m', 'Find the sum 5 + 10 + 15 + … + 100.', str(sum(range(5, 101, 5)))))
    q.append(('m', 'Find the sum of the first 50 natural numbers.', str(sum(range(1, 51)))))
    q.append(('h', 'How many two-digit numbers are divisible by 7?', str(len([k for k in range(10, 100) if k % 7 == 0]))))
    q.append(('h', 'Find the sum of all two-digit odd numbers.', str(sum(range(11, 100, 2)))))
    nn = [v for v in solve(n_/2*(2*9 + (n_-1)*8) - 636, n_) if v > 0][0]
    q.append(('h', 'How many terms of 9, 17, 25, … must be added to get 636?', str(nn)))
    q.append(('h', 'Savings: ₹100 in month 1, increasing by ₹50 each month. Total after 12 months?', f'₹{R(12,2)*(2*100+11*50)}'))
    q.append(('h', 'The sum of n terms of an AP is 3n² + 2n. Find its first term and common difference.', 'a = 5, d = 6'))
    return q

def L8():
    q = []
    q.append(('e', 'Write 3/8 as a percent.', '37.5%'))
    q.append(('e', 'Find 15% of 640.', str(R(15, 100)*640)))
    q.append(('e', 'Write 45% as a fraction in lowest terms.', str(R(45, 100))))
    q.append(('e', 'What percent of 80 is 20?', '25%'))
    q.append(('e', 'A shirt costs ₹500 and is sold for ₹575. Find the profit percent.', '15%'))
    q.append(('m', 'A number increased by 20% becomes 360. Find the number.', str(360/R(120, 100))))
    q.append(('m', 'A TV marked ₹24,000 is sold at 15% discount. Find the selling price.', f'₹{24000*R(85,100)}'))
    q.append(('m', 'Simple interest on ₹8000 at 9% p.a. for 3 years?', f'₹{8000*9*3//100}'))
    q.append(('m', 'Find the amount on ₹10,000 at 10% p.a. compounded annually for 2 years.', f'₹{10000*R(11,10)**2}'))
    q.append(('m', 'Price rises from ₹40 to ₹50. Find the percent increase.', '25%'))
    q.append(('m', 'Bought for ₹1200, sold at 12% loss. Find the selling price.', f'₹{1200*R(88,100)}'))
    q.append(('h', 'Two successive discounts of 20% and 10% equal a single discount of what percent?', f'{100 - 100*R(80,100)*R(90,100)}%'))
    q.append(('h', 'CI − SI on ₹5000 for 2 years at 8% p.a.?', f'₹{5000*R(108,100)**2 - 5000 - R(5000*8*2,100)}'))
    q.append(('h', 'A machine worth ₹50,000 depreciates 10% each year. Its value after 2 years?', f'₹{50000*R(9,10)**2}'))
    q.append(('h', 'At what rate does ₹6250 become ₹7290 in 2 years, compounded annually?', '8%'))
    q.append(('h', 'Selling at ₹720 gives 20% loss. What price gives 10% profit?', f'₹{720/R(80,100)*R(110,100)}'))
    return q

def L9():
    q = []
    q.append(('e', 'Cash price ₹5000; down payment ₹2000. How much is still owed?', '₹3000'))
    q.append(('e', 'Down payment ₹1000 + 4 instalments of ₹550. Total paid?', '₹3200'))
    q.append(('e', 'Cash price ₹3000, total paid in instalments ₹3200. Extra paid as interest?', '₹200'))
    q.append(('e', 'What is a "cash down payment"?', 'The part paid at the time of buying'))
    def rate(cash, down, k, inst):
        B = cash - down; I = k*inst - B; Pp = sum(B - j*inst for j in range(k)); return R(I*1200, Pp)
    r = rate(2600, 1000, 3, 550); q.append(('m', 'Cash ₹2600, or ₹1000 down + 3 monthly instalments of ₹550. Find the rate (SI, reducing balance).', f'{float(r):.2f}% p.a. (= {r}%)'))
    r = rate(8000, 3200, 5, 1000); q.append(('m', 'Cash ₹8000, or ₹3200 down + 5 monthly instalments of ₹1000. Find the rate.', f'{float(r):.2f}% p.a. (= {r}%)'))
    r = rate(2000, 500, 4, 400); q.append(('m', 'Cash ₹2000, or ₹500 down + 4 monthly instalments of ₹400. Find the rate.', f'{float(r):.2f}% p.a.'))
    x = symbols('x')
    def inst(cash, down, k, annual):
        B = cash - down; Rm = R(annual, 1200); return solve(k*x - B - Rm*sum(B - j*x for j in range(k)), x)[0]
    v = inst(7000, 1900, 6, 30); q.append(('m', 'Cash ₹7000, ₹1900 down, 6 monthly instalments at 30% p.a. Find each instalment.', f'₹{v}'))
    v = inst(34000, 20000, 5, 30); q.append(('m', 'Cash ₹34,000, ₹20,000 down, 5 monthly instalments at 30% p.a. Find each instalment.', f'₹{v}'))
    pv = lambda a, r, k: sum(a/(1+r)**j for j in range(1, k+1))
    q.append(('h', '₹11,000 down + 2 annual instalments of ₹6250 at 25% compound interest. Find the cash price.', f'₹{11000 + pv(6250, R(1,4), 2)}'))
    v = solve(pv(x, R(1, 10), 3) - (200000 - 67600), x)[0]
    q.append(('h', 'Flat ₹2,00,000 cash, or ₹67,600 down + 3 half-yearly instalments at 20% p.a. compounded half-yearly. Find each instalment.', f'₹{v}'))
    v = solve(pv(x, R(1, 20), 2) - 8200, x)[0]
    q.append(('h', 'A loan of ₹8200 is repaid in 2 equal annual instalments at 5% compound interest. Find each instalment.', f'₹{v}'))
    v = inst(15000, 4000, 4, 18); q.append(('h', 'Cash ₹15,000, ₹4000 down, 4 monthly instalments at 18% p.a. Find each instalment.', f'₹{float(v):.2f}'))
    q.append(('h', 'Which is cheaper: ₹12,000 cash, or ₹3000 down + 6 monthly instalments of ₹1600? By how much?', 'Cash, by ₹600'))
    q.append(('h', 'A cooler: ₹2400 cash or ₹600 down + 3 equal monthly instalments at 20% p.a. Find each instalment.', f'₹{float(inst(2400,600,3,20)):.2f}'))
    q.append(('h', 'Explain in one line why instalment buying usually costs more than cash.', 'You pay interest on the money still owed each month'))
    return q

def L10():
    q = []
    q.append(('e', 'Find the complement of 35°.', '55°'))
    q.append(('e', 'Find the supplement of 112°.', '68°'))
    q.append(('e', 'Two lines cross; one angle is 70°. Find the other three.', '110°, 70°, 110°'))
    q.append(('e', 'In a triangle two angles are 50° and 65°. Find the third.', '65°'))
    q.append(('e', 'An exterior angle of a triangle is 120° and one opposite interior angle is 45°. Find the other.', '75°'))
    x = symbols('x')
    q.append(('m', 'Angles (2x + 10)° and (3x − 20)° form a linear pair. Find x.', f'x = {solve(5*x-10-180, x)[0]}'))
    q.append(('m', 'Two parallel lines are cut by a transversal; one interior angle is 68°. Find the co-interior angle on the same side.', '112°'))
    q.append(('m', 'Angles of a triangle are in the ratio 2 : 3 : 4. Find them.', '40°, 60°, 80°'))
    q.append(('m', 'The angles of a triangle are x°, 2x° and 3x°. Find each.', '30°, 60°, 90°'))
    q.append(('m', 'In ΔABC, ∠A = 80° and the bisectors of ∠B and ∠C meet at O. Find ∠BOC.', '130°'))
    q.append(('m', 'Sum of interior angles of a hexagon?', '720°'))
    q.append(('h', 'Each interior angle of a regular polygon is 150°. How many sides?', str(360//30)))
    q.append(('h', 'In ΔABC, ∠B = 70°, ∠C = 30°, AD ⊥ BC, AE bisects ∠A. Find ∠DAE.', '20°'))
    q.append(('h', 'Locus of points equidistant from two parallel lines 8 cm apart?', 'A line midway, 4 cm from each'))
    q.append(('h', 'Prove: the sum of the exterior angles of a triangle (one at each vertex) is 360°.', 'Each exterior = 180° − interior; total 540° − 180° = 360°'))
    q.append(('h', 'AB ∥ CD; a transversal makes ∠1 = (4x − 10)° and alternate ∠2 = (2x + 30)°. Find x and ∠1.', 'x = 20, ∠1 = 70°'))
    return q

def L11():
    q = []
    for t, a in (('AB = PQ, BC = QR, CA = RP', 'SSS'), ('AB = PQ, ∠B = ∠Q, BC = QR', 'SAS'), ('∠A = ∠P, AB = PQ, ∠B = ∠Q', 'ASA'),
                 ('∠B = ∠Q = 90°, AC = PR, AB = PQ', 'RHS'), ('∠A = ∠P, ∠B = ∠Q, BC = QR', 'AAS')):
        q.append(('e', f'Name the congruence rule: {t}.', a))
    q.append(('m', 'ΔABC ≅ ΔDEF, AB = 6 cm, ∠B = 50°. Find DE and ∠E.', 'DE = 6 cm, ∠E = 50°'))
    q.append(('m', 'In isosceles ΔABC, AB = AC and ∠A = 40°. Find ∠B.', '70°'))
    q.append(('m', 'In ΔPQR, PQ = PR and ∠Q = 65°. Find ∠P.', '50°'))
    q.append(('m', 'Can triangles with AB = 4, BC = 5, ∠A = 40° and PQ = 4, QR = 5, ∠P = 40° be called congruent? Why?', 'Not necessarily — SSA is not a valid rule'))
    q.append(('m', 'Can sides 3 cm, 4 cm and 8 cm make a triangle?', 'No — 3 + 4 < 8'))
    q.append(('m', 'In ΔABC, AB = 7, BC = 5, CA = 9. Which angle is largest?', '∠B (opposite the longest side CA)'))
    q.append(('h', 'Prove that the diagonal AC of parallelogram ABCD divides it into two congruent triangles.', 'AB = CD, BC = DA, AC common → SSS'))
    q.append(('h', 'AD is the median of isosceles ΔABC (AB = AC). Prove AD ⊥ BC.', 'ΔABD ≅ ΔACD (SSS) → ∠ADB = ∠ADC = 90°'))
    q.append(('h', 'Prove that the perpendiculars from the midpoint of the base to the equal sides of an isosceles triangle are equal.', 'Right triangles congruent by AAS (or RHS) → equal'))
    q.append(('h', 'O is the midpoint of AB and CD. Prove AC ∥ BD.', 'ΔAOC ≅ ΔBOD (SAS) → ∠OAC = ∠OBD (alternate) → parallel'))
    q.append(('h', 'In ΔABC, ∠B = 45°, ∠C = 60°. Arrange the sides in increasing order.', 'AC < AB < BC'))
    return q

def L12():
    q = []
    q.append(('e', 'Name the point where the medians of a triangle meet.', 'Centroid'))
    q.append(('e', 'Name the point where the angle bisectors meet.', 'Incentre'))
    q.append(('e', 'Name the point where the altitudes meet.', 'Orthocentre'))
    q.append(('e', 'Which point is equidistant from the three vertices?', 'Circumcentre'))
    q.append(('e', 'In what ratio does the centroid divide each median?', '2 : 1 (from the vertex)'))
    q.append(('m', 'Median AD = 15 cm. Find AG and GD.', 'AG = 10 cm, GD = 5 cm'))
    q.append(('m', 'AG = 8 cm. Find the median AD.', '12 cm'))
    q.append(('m', 'Find the centroid of (1, 2), (5, 6), (3, −2).', f'({R(1+5+3,3)}, {R(2+6-2,3)})'))
    q.append(('m', 'A right triangle has legs 9 cm and 12 cm. Find its circumradius.', '7.5 cm'))
    q.append(('m', 'Where is the orthocentre of a right triangle?', 'At the right-angle vertex'))
    q.append(('m', '∠A = 60° in ΔABC; I is the incentre. Find ∠BIC.', '120°'))
    q.append(('h', 'Equilateral triangle of side 9 cm: find its circumradius and inradius.', f'R = {P(9/sqrt(3))} cm, r = {P(radsimp(9*sqrt(3)/6))} cm'))
    q.append(('h', 'Isosceles ΔABC: AB = AC = 10 cm, BC = 16 cm. Find AG.', f'{R(2,3)*6} cm'))
    q.append(('h', 'Inradius of a right triangle with sides 5, 12, 13?', f'{R(30, 15)} cm'))
    q.append(('h', 'Prove BE + CF > (3/2)BC for medians BE and CF.', 'In ΔGBC: ⅔BE + ⅔CF > BC'))
    q.append(('h', 'In which triangle does the circumcentre lie outside? Explain.', 'Obtuse — its perpendicular bisectors meet beyond the longest side'))
    return q

TITLES = {7: 'Arithmetic Progressions', 8: 'Percentage and its Applications', 9: 'Instalment Buying', 10: 'Lines and Angles', 11: 'Congruence of Triangles', 12: 'Concurrent Lines'}
if __name__ == '__main__':
    for n, f in ((7, L7), (8, L8), (9, L9), (10, L10), (11, L11), (12, L12)):
        qs = f(); print(n, render(n, TITLES[n], qs))
        for _, qq, aa in qs: print('   ', qq[:70], '→', aa)
