from sympy import *
from engine import render
from ws_13_19 import F
R = Rational
pi7 = R(22, 7)

def L20():
    q = []
    q.append(('e', 'Area of a rectangle 12 cm by 7 cm?', '84 cm²'))
    q.append(('e', 'Perimeter of a square of side 9 cm?', '36 cm'))
    q.append(('e', 'Area of a triangle with base 10 cm and height 6 cm?', '30 cm²'))
    q.append(('e', 'Area of a circle of radius 7 cm (π = 22/7)?', f'{F(pi7*49)} cm²'))
    q.append(('e', 'Area of a parallelogram with base 8 cm and height 5 cm?', '40 cm²'))
    s = R(13+14+15, 2); q.append(('m', "Area of a triangle with sides 13, 14, 15 cm (Heron's formula)?", f'{F(sqrt(s*(s-13)*(s-14)*(s-15)))} cm²'))
    q.append(('m', 'Area of an equilateral triangle of side 6 cm?', f'9√3 cm² (≈ {F(9*sqrt(3))} cm²)'))
    q.append(('m', 'Trapezium: parallel sides 10 cm and 16 cm, height 7 cm. Area?', f'{F(R(26*7,2))} cm²'))
    q.append(('m', 'Rhombus with diagonals 16 cm and 12 cm. Area and side?', f'{F(R(16*12,2))} cm², side 10 cm'))
    q.append(('m', 'A wheel of radius 35 cm. Distance covered in 100 turns?', f'{F(2*pi7*35*100/100)} m'))
    q.append(('m', 'Circumference of a circle is 88 cm. Find its area.', f'{F(pi7*14**2)} cm²'))
    q.append(('h', 'Area of a ring between circles of radii 10 cm and 4 cm (π = 3.14)?', f'{F(R(314,100)*(100-16))} cm²'))
    q.append(('h', 'Sector of radius 21 cm and angle 60°: arc length and area?', f'{F(pi7*42*R(60,360))} cm, {F(pi7*441*R(60,360))} cm²'))
    q.append(('h', 'A 1 m wide path runs outside a 20 m × 15 m lawn. Area of the path?', f'{22*17-20*15} m²'))
    q.append(('h', 'A square of side 14 cm has a quadrant of radius 14 cm cut at one corner. Remaining area?', f'{F(196-pi7*196/4)} cm²'))
    q.append(('h', 'Fencing a 50 m × 30 m field costs ₹25 per m. Total cost?', f'₹{2*(50+30)*25}'))
    return q

def L21():
    q = []
    q.append(('e', 'Volume of a cube of edge 5 cm?', '125 cm³'))
    q.append(('e', 'Total surface area of a cube of edge 4 cm?', '96 cm²'))
    q.append(('e', 'Volume of a cuboid 10 × 6 × 4 cm?', '240 cm³'))
    q.append(('e', 'How many litres in 1 m³?', '1000 L'))
    q.append(('e', 'Curved surface area of a cylinder, r = 7 cm, h = 10 cm (π = 22/7)?', f'{F(2*pi7*7*10)} cm²'))
    q.append(('m', 'Volume of a cylinder, r = 7 cm, h = 20 cm?', f'{F(pi7*49*20)} cm³'))
    q.append(('m', 'Cone: r = 6 cm, h = 8 cm. Slant height and curved surface area (π = 3.14)?', f'l = 10 cm, CSA = {F(R(314,100)*6*10)} cm²'))
    q.append(('m', 'Volume of a cone, r = 7 cm, h = 12 cm?', f'{F(R(1,3)*pi7*49*12)} cm³'))
    q.append(('m', 'Surface area of a sphere of radius 7 cm?', f'{F(4*pi7*49)} cm²'))
    q.append(('m', 'Volume of a sphere of radius 21 cm?', f'{F(R(4,3)*pi7*21**3)} cm³'))
    q.append(('m', 'Total surface area of a cuboid 8 × 6 × 5 cm?', f'{2*(48+30+40)} cm²'))
    q.append(('h', 'A tank 2 m × 1.5 m × 1 m: how many litres does it hold?', f'{F(2*R(3,2)*1*1000)} L'))
    q.append(('h', 'How many 2 cm cubes fit in a 10 × 8 × 6 cm box?', f'{5*4*3}'))
    q.append(('h', 'A sphere of radius 6 cm is melted into a cylinder of radius 4 cm. Height of the cylinder?', f'{F(R(4,3)*216/16)} cm'))
    q.append(('h', 'Hemisphere of radius 7 cm: total surface area?', f'{F(3*pi7*49)} cm²'))
    q.append(('h', 'Edge of a cube is doubled. How many times does its volume become?', '8 times'))
    return q

def L22():
    q = []
    q.append(('e', 'In right ΔABC (∠B = 90°), AB = 3, BC = 4, AC = 5. Find sin A.', '4/5'))
    q.append(('e', 'Same triangle: find cos A and tan A.', 'cos A = 3/5, tan A = 4/3'))
    q.append(('e', 'Write cosec θ in terms of sin θ.', '1/sin θ'))
    q.append(('e', 'sin² θ + cos² θ = ?', '1'))
    q.append(('e', 'Write tan θ in terms of sin θ and cos θ.', 'sin θ / cos θ'))
    q.append(('m', 'If sin A = 5/13, find cos A and tan A.', 'cos A = 12/13, tan A = 5/12'))
    q.append(('m', 'If tan θ = 8/15, find sin θ and sec θ.', 'sin θ = 8/17, sec θ = 17/15'))
    q.append(('m', 'If cot A = 7/24, find cosec A.', '25/24'))
    q.append(('m', 'Simplify (1 − sin² θ) sec² θ.', '1'))
    q.append(('m', 'Simplify (sec² θ − 1) cot² θ.', '1'))
    q.append(('m', 'If 3 tan A = 4, find (sin A + cos A)/(sin A − cos A).', f'{(R(4,5)+R(3,5))/(R(4,5)-R(3,5))}'))
    q.append(('h', 'Prove: (1 + tan² A)(1 − sin² A) = 1.', 'sec² A · cos² A = 1'))
    q.append(('h', 'Prove: sin θ/(1 + cos θ) = (1 − cos θ)/sin θ.', 'Cross-multiply: sin² θ = 1 − cos² θ'))
    q.append(('h', 'Prove: (sec A − tan A)(sec A + tan A) = 1.', 'sec² A − tan² A = 1'))
    q.append(('h', 'If sec θ + tan θ = 3, find sec θ − tan θ.', '1/3'))
    q.append(('h', 'Prove: cos A/(1 − sin A) = sec A + tan A.', 'Multiply by (1 + sin A): cos A(1 + sin A)/cos² A'))
    return q

def L23():
    q = []
    q.append(('e', 'Value of sin 30°?', '1/2'))
    q.append(('e', 'Value of tan 45°?', '1'))
    q.append(('e', 'Value of cos 60°?', '1/2'))
    q.append(('e', 'Value of sin 90°?', '1'))
    q.append(('e', 'Value of tan 60°?', '√3'))
    v = lambda e: str(nsimplify(e)).replace('sqrt(', '√(').replace('*', '')
    q.append(('m', 'Evaluate sin 60° cos 30° + cos 60° sin 30°.', str(nsimplify(sin(pi/3)*cos(pi/6)+cos(pi/3)*sin(pi/6)))))
    q.append(('m', 'Evaluate 2 tan² 45° + cos² 30° − sin² 60°.', str(nsimplify(2*1 + cos(pi/6)**2 - sin(pi/3)**2))))
    q.append(('m', 'Evaluate sin² 30° + cos² 30°.', '1'))
    q.append(('m', 'Evaluate (tan 60° − tan 30°)/(1 + tan 60° tan 30°).', f'1/√3 (= tan 30°)'))
    q.append(('m', 'Find θ if 2 sin θ = 1 (0° < θ < 90°).', '30°'))
    q.append(('m', 'Find θ if √3 tan θ = 3.', '60°'))
    q.append(('h', 'A 20 m ladder makes 60° with the ground. How high up the wall does it reach?', f'10√3 m ≈ {F(10*sqrt(3))} m'))
    q.append(('h', 'From 50 m away, the angle of elevation of a tower top is 45°. Height?', '50 m'))
    q.append(('h', 'A kite string 100 m long makes 30° with the ground. Height of the kite?', '50 m'))
    q.append(('h', 'Shadow of a pole is √3 times its height. Find the sun’s angle of elevation.', '30°'))
    q.append(('h', 'Evaluate sin 45° cos 45° + sin 30°.', str(nsimplify(sin(pi/4)*cos(pi/4)+R(1,2)))))
    return q

def L24():
    q = []
    data = [12, 15, 12, 18, 20, 15, 12, 25]
    q.append(('e', 'What is primary data?', 'Data collected first-hand by the investigator'))
    q.append(('e', f'Range of {", ".join(map(str,data))}?', str(max(data)-min(data))))
    q.append(('e', 'Class 10–20: find its class mark.', '15'))
    q.append(('e', 'Class size of 20–30, 30–40, …?', '10'))
    q.append(('e', 'Upper limit of class 40–50?', '50'))
    q.append(('m', 'Tally marks show one full bundle of five (four lines crossed by a fifth) and three more lines. Frequency?', '8'))
    q.append(('m', f'Frequency of 12 in {", ".join(map(str,data))}?', str(data.count(12))))
    q.append(('m', 'Frequencies 3, 5, 8, 4 for classes 0–10…30–40. Write cumulative frequencies.', ', '.join(str(sum([3,5,8,4][:i+1])) for i in range(4))))
    q.append(('m', 'In a histogram, what does the area of each bar show?', 'The frequency of that class (for equal widths, height ∝ frequency)'))
    q.append(('m', 'Convert classes 1–10, 11–20, 21–30 to continuous classes.', '0.5–10.5, 10.5–20.5, 20.5–30.5'))
    q.append(('m', 'Which graph joins the midpoints of the tops of histogram bars?', 'Frequency polygon'))
    q.append(('h', 'Marks: 0–10:2, 10–20:5, 20–30:9, 30–40:3, 40–50:1. Total students and the modal class?', f'{2+5+9+3+1}, modal class 20–30'))
    q.append(('h', 'Same table: how many scored below 30?', str(2+5+9)))
    q.append(('h', 'Same table: what percent scored 30 or more?', f'{F(R(4,20)*100)}%'))
    q.append(('h', 'A frequency polygon needs two extra points. Where are they placed?', 'At the class marks of an imaginary class before the first and after the last, with frequency 0'))
    q.append(('h', 'Why draw a bar graph, not a histogram, for favourite colours?', 'The data is in categories, not continuous classes'))
    return q

def L25():
    q = []
    a = [4, 7, 9, 10, 15]
    q.append(('e', f'Mean of {", ".join(map(str,a))}?', F(R(sum(a), len(a)))))
    q.append(('e', 'Median of 3, 8, 5, 10, 7?', '7'))
    q.append(('e', 'Mode of 2, 3, 3, 5, 3, 7, 5?', '3'))
    q.append(('e', 'Median of 4, 6, 9, 11?', F(R(6+9, 2))))
    q.append(('e', 'Mean of the first 10 natural numbers?', F(R(55, 10))))
    q.append(('m', 'The mean of 5 numbers is 18. If one number is removed the mean is 16. Find the number removed.', str(5*18-4*16)))
    x = [5, 10, 15, 20]; f = [3, 7, 6, 4]
    q.append(('m', 'Find the mean: x = 5, 10, 15, 20; f = 3, 7, 6, 4.', F(R(sum(i*j for i, j in zip(x, f)), sum(f)))))
    q.append(('m', 'Mean of 6, 8, x, 12 is 9. Find x.', str(36-26)))
    q.append(('m', 'Median of 12, 5, 9, 20, 15, 7?', F(R(9+12, 2))))
    q.append(('m', 'Mean of 20 observations is 15; one value 25 was read as 52. Correct mean?', F(R(300-52+25, 20))))
    q.append(('m', 'Mode of 1, 2, 2, 4, 4, 4, 5, 6, 6?', '4'))
    mid = [5, 15, 25, 35, 45]; fr = [4, 6, 10, 6, 4]
    q.append(('h', 'Find the mean (class marks): 0–10:4, 10–20:6, 20–30:10, 30–40:6, 40–50:4.', F(R(sum(m*g for m, g in zip(mid, fr)), sum(fr)))))
    q.append(('h', 'Mean of 1, 2, 3, …, n is 8. Find n.', str(15)))
    q.append(('h', 'Average of two groups: 30 students mean 60, 20 students mean 70. Combined mean?', F(R(30*60+20*70, 50))))
    q.append(('h', 'Each value of a data set is increased by 5. What happens to the mean, median and mode?', 'Each increases by 5'))
    q.append(('h', 'Mean of 10 numbers is 25. Each is multiplied by 3. New mean?', '75'))
    return q

def L26():
    q = []
    q.append(('e', 'Probability of getting a head when a coin is tossed?', '1/2'))
    q.append(('e', 'Probability of getting 4 on a die?', '1/6'))
    q.append(('e', 'Probability of an impossible event?', '0'))
    q.append(('e', 'Probability of a sure event?', '1'))
    q.append(('e', 'If P(E) = 0.3, find P(not E).', '0.7'))
    q.append(('m', 'A die is thrown. P(an even number)?', '1/2'))
    q.append(('m', 'A die is thrown. P(a number greater than 4)?', '1/3'))
    q.append(('m', 'A bag has 3 red and 5 blue balls. P(red)?', str(R(3, 8))))
    q.append(('m', 'A card is drawn from 52. P(a king)?', str(R(4, 52))))
    q.append(('m', 'A card is drawn from 52. P(a red card)?', '1/2'))
    q.append(('m', 'A coin tossed 200 times gives 112 heads. Experimental P(head)?', str(R(112, 200))))
    two = [(a, b) for a in range(1, 7) for b in range(1, 7)]
    q.append(('h', 'Two dice are thrown. P(sum = 8)?', str(R(sum(a+b == 8 for a, b in two), 36))))
    q.append(('h', 'Two dice are thrown. P(a doublet)?', str(R(sum(a == b for a, b in two), 36))))
    q.append(('h', 'Two coins are tossed. P(at least one head)?', '3/4'))
    q.append(('h', 'Numbers 1–20: P(a prime number)?', str(R(len([n for n in range(1, 21) if isprime(n)]), 20))))
    q.append(('h', 'Two dice: P(sum is less than 5)?', str(R(sum(a+b < 5 for a, b in two), 36))))
    return q

TITLES = {20: 'Perimeter and Area of Plane Figures', 21: 'Surface Area and Volume of Solid Figures', 22: 'Introduction to Trigonometry',
          23: 'Trigonometric Ratios of Some Special Angles', 24: 'Data and their Representation', 25: 'Measures of Central Tendency', 26: 'Introduction to Probability'}
if __name__ == '__main__':
    for n, f in ((20, L20), (21, L21), (22, L22), (23, L23), (24, L24), (25, L25), (26, L26)):
        qs = f(); assert len(qs) == 16 and [l for l, _, _ in qs].count('e') == 5, n
        print(n, render(n, TITLES[n], qs))
        for _, qq, aa in qs: print('   ', qq[:66], '→', aa)
