from sympy import *
from engine import render
from ws_1_6 import P
R = Rational

def F(v, d=2):
    """number -> clean text: ints stay ints, else rounded to d places, minus sign as −"""
    v = nsimplify(v)
    s = str(v) if v.is_Integer else f'{float(v):.{d}f}'.rstrip('0').rstrip('.')
    return s.replace('-', '−')

def L13():
    q = []
    q.append(('e', 'Three angles of a quadrilateral are 75°, 90° and 105°. Find the fourth.', f'{360-75-90-105}°'))
    q.append(('e', 'One angle of a parallelogram is 65°. Find the other three.', '115°, 65°, 115°'))
    q.append(('e', 'Name the quadrilateral whose diagonals are equal and bisect each other at right angles.', 'Square'))
    q.append(('e', 'The diagonals of a rhombus are 10 cm and 24 cm. Find its side.', f'{F(sqrt(5**2+12**2))} cm'))
    q.append(('e', 'In a parallelogram ABCD, AB = 7 cm and BC = 5 cm. Find its perimeter.', '24 cm'))
    x = symbols('x')
    q.append(('m', 'The angles of a quadrilateral are in the ratio 3 : 5 : 9 : 13. Find them.', ', '.join(f'{360*k//30}°' for k in (3, 5, 9, 13))))
    q.append(('m', 'Two adjacent angles of a parallelogram are (3x − 4)° and (3x + 10)°. Find x and the angles.', f'x = {solve(6*x+6-180,x)[0]}, angles 83° and 97°'))
    q.append(('m', 'D, E are midpoints of AB, AC of ΔABC; BC = 14 cm. Find DE.', '7 cm'))
    q.append(('m', 'In trapezium ABCD (AB ∥ DC), ∠A = 55°, ∠B = 70°. Find ∠D and ∠C.', '∠D = 125°, ∠C = 110°'))
    q.append(('m', 'The diagonals of a rectangle ABCD meet at O; ∠OAB = 35°. Find ∠OBA and ∠AOB.', '∠OBA = 35°, ∠AOB = 110°'))
    q.append(('m', 'Sides of ΔABC are 8, 10, 12 cm. Find the perimeter of the triangle formed by joining the midpoints.', '15 cm'))
    q.append(('h', 'Prove: the bisectors of the angles of a parallelogram form a rectangle.', 'Adjacent half-angles sum to 90° → each angle of the inner figure is 90°'))
    q.append(('h', 'Prove: if the diagonals of a parallelogram are equal, it is a rectangle.', 'ΔABC ≅ ΔBAD (SSS) → ∠A = ∠B, and ∠A + ∠B = 180° → 90° each'))
    q.append(('h', 'ABCD is a rhombus with ∠ABC = 120°. Find ∠ACB and ∠BDC.', '∠ACB = 30°, ∠BDC = 60°'))
    q.append(('h', 'Prove: joining midpoints of the sides of any quadrilateral gives a parallelogram.', 'Each pair of opposite segments ∥ a diagonal and = half of it (midpoint theorem)'))
    q.append(('h', 'Rhombus side 13 cm, one diagonal 10 cm. Find the other diagonal and the area.', f'{2*12} cm, {R(10*24,2)} cm²'))
    return q

def L14():
    q = []
    q.append(('e', 'State the AA similarity criterion.', 'Two pairs of equal angles → triangles are similar'))
    q.append(('e', 'ΔABC ~ ΔPQR, AB = 4, PQ = 6. Find the ratio of their sides.', '2 : 3'))
    q.append(('e', 'Are all equilateral triangles similar?', 'Yes — all angles are 60°'))
    q.append(('e', 'In ΔABC, DE ∥ BC, AD = 2, DB = 3, AE = 4. Find EC.', f'{F(R(4*3,2))}'))
    q.append(('e', 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.', '10 cm'))
    q.append(('m', 'ΔABC ~ ΔDEF, areas 64 cm² and 121 cm², EF = 15.4 cm. Find BC.', f'{F(15.4*R(8,11))} cm'))
    q.append(('m', 'A 1.5 m girl casts a 2 m shadow when a pole casts a 12 m shadow. Height of the pole?', f'{F(R(15,10)*12/2)} m'))
    q.append(('m', 'Sides of two similar triangles are in the ratio 4 : 9. Ratio of their areas?', '16 : 81'))
    q.append(('m', 'Is a triangle with sides 7, 24, 25 cm right-angled?', f'Yes — 7² + 24² = {7**2+24**2} = 25²'))
    q.append(('m', 'A 10 m ladder reaches a window 8 m high. How far is its foot from the wall?', '6 m'))
    q.append(('m', 'In ΔABC, DE ∥ BC, AD/DB = 3/5, AC = 5.6 cm. Find AE.', f'{F(R(56,10)*R(3,8))} cm'))
    q.append(('h', 'In right ΔABC (∠B = 90°), BD ⊥ AC; AD = 4, DC = 9. Find BD.', f'{F(sqrt(36))}'))
    q.append(('h', 'Two poles 6 m and 11 m stand 12 m apart. Distance between their tops?', '13 m'))
    q.append(('h', 'Prove: the ratio of areas of similar triangles equals the square of the ratio of their sides.', 'Area ratio = (base·height) ratio; heights are in the side ratio too'))
    q.append(('h', 'Side of an equilateral triangle is 2a. Find its altitude.', 'a√3'))
    q.append(('h', 'Prove Pythagoras: in right ΔABC (∠B = 90°), AC² = AB² + BC².', 'Draw BD ⊥ AC; ΔADB ~ ΔABC and ΔBDC ~ ΔABC → AB² = AD·AC, BC² = DC·AC; add'))
    return q

def L15():
    q = []
    q.append(('e', 'The diameter of a circle is 14 cm. Find its radius.', '7 cm'))
    q.append(('e', 'What is the longest chord of a circle called?', 'Diameter'))
    q.append(('e', 'How many circles can pass through three non-collinear points?', 'Exactly one'))
    q.append(('e', 'Equal chords of a circle are ___ from the centre.', 'Equidistant'))
    q.append(('e', 'The perpendicular from the centre to a chord ___ the chord.', 'Bisects'))
    q.append(('m', 'Radius 13 cm, chord 24 cm. Distance of the chord from the centre?', f'{F(sqrt(13**2-12**2))} cm'))
    q.append(('m', 'Radius 5 cm; a chord is 3 cm from the centre. Length of the chord?', f'{2*4} cm'))
    q.append(('m', 'A chord 16 cm long is 6 cm from the centre. Find the radius.', '10 cm'))
    q.append(('m', 'Chords AB and CD are equal. The distance of AB from the centre is 4 cm. Find the distance of CD.', '4 cm'))
    q.append(('m', 'Circumference of a circle of radius 7 cm (π = 22/7)?', f'{F(2*R(22,7)*7)} cm'))
    q.append(('m', 'Radius 10 cm; chord is 6 cm from the centre. Find the chord.', f'{2*8} cm'))
    q.append(('h', 'Parallel chords 6 cm and 8 cm on opposite sides of the centre of a circle of radius 5 cm. Distance between them?', f'{4+3} cm'))
    q.append(('h', 'Same chords (6 cm, 8 cm, radius 5 cm) on the same side. Distance between them?', f'{4-3} cm'))
    q.append(('h', 'Prove: the perpendicular from the centre to a chord bisects it.', 'ΔOMA ≅ ΔOMB (RHS) → AM = MB'))
    q.append(('h', 'Two circles of radii 10 cm and 17 cm cut at A, B; AB = 16 cm. Distance between centres?', f'{6+15} cm'))
    q.append(('h', 'A chord of a circle of radius 6 cm subtends 60° at the centre. Find its length.', '6 cm'))
    return q

def L16():
    q = []
    q.append(('e', 'An arc subtends 80° at the centre. What angle does it subtend at the circle?', '40°'))
    q.append(('e', 'Angle in a semicircle is ___.', '90°'))
    q.append(('e', 'In cyclic quadrilateral ABCD, ∠A = 110°. Find ∠C.', '70°'))
    q.append(('e', 'Angles in the same segment of a circle are ___.', 'Equal'))
    q.append(('e', 'In cyclic ABCD, ∠B = 95°. Find ∠D.', '85°'))
    q.append(('m', '∠BOC = 130° at the centre. Find ∠BAC (A on the major arc).', '65°'))
    q.append(('m', 'AB is a diameter; ∠BAC = 35°. Find ∠ABC.', '55°'))
    q.append(('m', 'Exterior angle of cyclic quadrilateral ABCD at B is 105°. Find ∠D.', '105°'))
    q.append(('m', 'In cyclic ABCD, ∠A = (2x + 4)°, ∠C = (4x − 64)°. Find x and ∠A.', f'x = {(180+60)//6}, ∠A = {2*40+4}°'))
    q.append(('m', 'ABCD cyclic; ∠DBC = 55°, ∠BAC = 45°. Find ∠BCD.', '80°'))
    q.append(('m', 'O is the centre; ∠OAB = 25°. Find ∠ACB (C on the major arc).', '65°'))
    q.append(('h', 'Prove: opposite angles of a cyclic quadrilateral add up to 180°.', 'Each is half its arc at the centre; the two arcs make 360°'))
    q.append(('h', 'Prove: a cyclic parallelogram is a rectangle.', '∠A = ∠C (parallelogram) and ∠A + ∠C = 180° → 90°'))
    q.append(('h', 'An isosceles trapezium: is it cyclic? Give the reason.', 'Yes — base angles equal, so opposite angles add to 180°'))
    q.append(('h', 'ABC is equilateral inscribed in a circle; D is on minor arc BC. Find ∠BDC.', '120°'))
    q.append(('h', 'Chord AB equals the radius. Find the angle it subtends at a point on the major arc.', '30°'))
    return q

def L17():
    q = []
    q.append(('e', 'How many tangents can be drawn to a circle from a point outside it?', 'Two'))
    q.append(('e', 'The tangent at a point is ___ to the radius through that point.', 'Perpendicular'))
    q.append(('e', 'Tangent lengths from an external point are ___.', 'Equal'))
    q.append(('e', 'How many tangents from a point on the circle?', 'One'))
    q.append(('e', 'A line meeting a circle in two points is called a ___.', 'Secant'))
    q.append(('m', 'Point 13 cm from the centre, radius 5 cm. Length of the tangent?', '12 cm'))
    q.append(('m', 'Tangent from P is 24 cm; P is 25 cm from the centre. Radius?', '7 cm'))
    q.append(('m', 'PA, PB are tangents; ∠APB = 50°. Find ∠AOB.', '130°'))
    q.append(('m', 'PA, PB tangents; ∠AOB = 110°. Find ∠PAB.', '55°'))
    q.append(('m', 'PAB is a secant; PA = 4, AB = 5; PT is a tangent. Find PT.', '6'))
    q.append(('m', 'Two concentric circles of radii 5 cm and 3 cm. Length of the chord of the larger circle that touches the smaller?', '8 cm'))
    q.append(('h', 'Secants PAB and PCD: PA = 3, AB = 9, PC = 4. Find CD.', f'{F(R(3*12,4)-4)}'))
    q.append(('h', 'A quadrilateral ABCD circumscribes a circle; AB = 6, BC = 7, CD = 4. Find AD.', '3'))
    q.append(('h', 'Prove: tangents from an external point are equal.', 'ΔOAP ≅ ΔOBP (RHS) → PA = PB'))
    q.append(('h', 'Chord AB and tangent at A make 50°. Find the angle AB subtends in the alternate segment.', '50°'))
    q.append(('h', 'Triangle sides 8, 10, 12 cm with incircle. Tangent lengths from each vertex?', '3 cm, 5 cm and 7 cm (each = s − opposite side, s = 15)'))
    return q

def L18():
    q = []
    q.append(('e', 'Which instruments are used for geometric constructions?', 'Ruler and compasses'))
    q.append(('e', 'To divide a segment in ratio 3 : 4, how many equal arcs are marked on the ray?', '7'))
    q.append(('e', 'Can a triangle be built with sides 4, 5, 10 cm?', 'No — 4 + 5 < 10'))
    q.append(('e', 'Which tool draws an angle of 60° without a protractor?', 'Compasses (arc with the same radius)'))
    q.append(('e', 'How many tangents can be drawn from a point inside a circle?', 'None'))
    q.append(('m', 'Divide a 7.6 cm segment in ratio 5 : 8. Length of each part (check)?', f'{F(R(76,10)*R(5,13))} cm and {F(R(76,10)*R(8,13))} cm'))
    q.append(('m', 'Construct ΔABC: BC = 6 cm, ∠B = 60°, AB = 5 cm. Find AC (check by cosine rule).', f'{F(sqrt(36+25-2*6*5*R(1,2)))} cm'))
    q.append(('m', 'Draw a tangent from a point 10 cm from the centre of a 6 cm circle. Expected tangent length?', '8 cm'))
    q.append(('m', 'Construct ΔABC: BC = 7, ∠B = 45°, ∠C = 60°. Find ∠A.', '75°'))
    q.append(('m', 'Triangle similar to sides 4, 5, 6 cm with scale 3/2. New sides?', '6, 7.5, 9 cm'))
    q.append(('m', 'Construct an equilateral triangle of altitude 6 cm. Its side (check)?', f'{F(12/sqrt(3))} cm'))
    q.append(('h', 'Construct ΔABC with BC = 8 cm, ∠B = 45°, AB + AC = 13 cm. Find AB (check).', f'{F(solve(symbols("c")+sqrt(64+symbols("c")**2-16*symbols("c")*cos(pi/4))-13, symbols("c"))[0])} cm'))
    q.append(('h', 'Construct ΔABC with BC = 6 cm, ∠B = 60°, AB − AC = 1.2 cm. Find AB (check).', f'{F(solve(symbols("c")-sqrt(36+symbols("c")**2-6*symbols("c"))-R(6,5), symbols("c"))[0])} cm'))
    q.append(('h', 'Construct a triangle with perimeter 11 cm and base angles 60° and 45°. Write the steps.', 'Draw PQ = 11; angles 30° and 22.5° at P, Q; meet at A; perpendicular bisectors of AP, AQ give B, C'))
    q.append(('h', 'Construct tangents to a 4 cm circle from a point 9 cm away. Expected length?', f'{F(sqrt(81-16))} cm'))
    q.append(('h', 'Why does the midpoint method give a right angle at the tangent point?', 'Angle in a semicircle is 90°'))
    return q

def L19():
    q = []
    d = lambda a, b: sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2)
    q.append(('e', 'In which quadrant is (−3, 5)?', 'II'))
    q.append(('e', 'Distance of (6, −8) from the origin?', F(d((6, -8), (0, 0)))))
    q.append(('e', 'Midpoint of (2, 3) and (8, 7)?', '(5, 5)'))
    q.append(('e', 'Coordinates of a point on the y-axis 4 units below the origin?', '(0, −4)'))
    q.append(('e', 'Abscissa of (7, −2)?', '7'))
    q.append(('m', 'Distance between (−1, 3) and (5, −5)?', F(d((-1, 3), (5, -5)))))
    q.append(('m', 'Point dividing (1, 7) and (4, −3) in ratio 2 : 3?', f'({F(R(2*4+3*1,5))}, {F(R(2*-3+3*7,5))})'))
    q.append(('m', 'Find x if the distance between (x, 3) and (5, 7) is 5.', 'x = 2 or 8'))
    q.append(('m', 'Centroid of (−1, 4), (3, 2), (4, −3)?', f'({F(R(6,3))}, {F(R(3,3))})'))
    q.append(('m', 'Is the triangle (0,0), (3,0), (0,4) right-angled? Hypotenuse?', 'Yes, 5'))
    q.append(('m', 'One end of a diameter is (2, 3); centre (−2, 5). Other end?', '(−6, 7)'))
    q.append(('h', 'Show (1, 1), (2, 3), (3, 5) are collinear.', 'AB = √5, BC = √5, AC = 2√5 = AB + BC'))
    q.append(('h', 'Show (1, 2), (4, 3), (6, 6), (3, 5) form a parallelogram.', 'Diagonal midpoints both (3.5, 4)'))
    q.append(('h', 'Point on the x-axis equidistant from (2, −5) and (−2, 9)?', f'({solve((symbols("x")-2)**2+25-(symbols("x")+2)**2-81, symbols("x"))[0]}, 0)'.replace('-', '−')))
    q.append(('h', 'Ratio in which the y-axis divides the join of (5, −6) and (−1, −4)?', '5 : 1'))
    q.append(('h', 'Is the triangle (0, 0), (4, 0), (2, 2√3) equilateral?', 'Yes — all sides 4'))
    return q

TITLES = {13: 'Quadrilaterals', 14: 'Similarity of Triangles', 15: 'Circles', 16: 'Angles in a Circle and Cyclic Quadrilateral',
          17: 'Secants, Tangents and their Properties', 18: 'Constructions', 19: 'Co-ordinate Geometry'}
if __name__ == '__main__':
    for n, f in ((13, L13), (14, L14), (15, L15), (16, L16), (17, L17), (18, L18), (19, L19)):
        qs = f(); assert len(qs) == 16 and [l for l, _, _ in qs].count('e') == 5, n
        print(n, render(n, TITLES[n], qs))
        for _, qq, aa in qs: print('   ', qq[:66], '→', aa)
