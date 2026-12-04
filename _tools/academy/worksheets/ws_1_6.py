from sympy import *
from engine import render
import re
x, y, a, b = symbols('x y a b')
SUP = str.maketrans('0123456789-', '⁰¹²³⁴⁵⁶⁷⁸⁹⁻')
def P(e):
    """sympy expression -> readable text: x**2 -> x², 2*x -> 2x, sqrt(3) -> √3"""
    s = str(e)
    s = re.sub(r'sqrt\(([^()]+)\)', r'√\1', s)
    s = re.sub(r'\*\*(-?\d+)', lambda m: m.group(1).translate(SUP), s)
    s = s.replace('*', '').replace('-', '−')
    return s
R = Rational

def L1():
    q = []
    q.append(('e', 'Write 0.75 as a fraction p/q in lowest terms.', P(nsimplify('0.75'))))
    q.append(('e', 'Write 3/8 as a decimal.', str(R(3, 8).evalf(4)).rstrip('0').rstrip('.')))
    q.append(('e', 'Is √49 rational or irrational?', 'Rational (√49 = 7)'))
    q.append(('e', 'Is √7 rational or irrational?', 'Irrational'))
    q.append(('e', 'Find one rational number between 1/3 and 1/2.', f'{R(1,3)/2+R(1,2)/2} (any number between them is correct)'))
    q.append(('e', 'Arrange in ascending order: 2/3, 3/5, 5/8.', ', '.join(str(v) for v in sorted([R(2,3), R(3,5), R(5,8)]))))
    r = R(4, 9); q.append(('m', 'Express 0.444… (0.4 recurring) as p/q.', str(r)))
    r = R(35, 99); q.append(('m', 'Express 0.353535… (0.35 recurring) as p/q.', str(r)))
    r = R(47, 90); q.append(('m', 'Express 0.5222… (0.52 with 2 recurring) as p/q.', str(r)))
    q.append(('m', 'Simplify: 2/3 + 5/6 − 1/4.', str(R(2,3)+R(5,6)-R(1,4))))
    q.append(('m', 'Simplify: (3/4) × (8/9) ÷ (2/3).', str(R(3,4)*R(8,9)/R(2,3))))
    q.append(('m', 'Find three rational numbers between 2 and 3.', '2.25, 2.5, 2.75 (any three between 2 and 3)'))
    q.append(('m', 'Without dividing, say whether 7/40 has a terminating decimal. Then find it.', f'Yes (40 = 2³ × 5); {float(R(7,40))}'))
    q.append(('h', 'Express 1.2343434… (34 recurring) as p/q.', str(R(12343-123, 9900))))
    q.append(('h', 'Is 0.101001000100001… rational? Give a reason.', 'Irrational: non-terminating and non-recurring'))
    q.append(('h', 'Find the value of (−2/3)³ × (9/4)².', str(R(-2,3)**3 * R(9,4)**2)))
    return q

def L2():
    q = []
    q.append(('e', 'Simplify: 2⁵ × 2³.', '2⁸ = ' + str(2**8)))
    q.append(('e', 'Simplify: 3⁷ ÷ 3⁴.', str(3**3)))
    q.append(('e', 'Find the value of 5⁰ + 2⁻¹.', str(1 + R(1, 2))))
    q.append(('e', 'Write 0.00052 in standard form.', '5.2 × 10⁻⁴'))
    q.append(('e', 'Simplify: √12.', P(sqrt(12))))
    q.append(('m', 'Simplify: (2³)² × 2⁻⁴.', str(2**2)))
    q.append(('m', 'Find the value of (27)^(2/3).', str(27**R(2, 3))))
    q.append(('m', 'Find the value of (16/81)^(−3/4).', str(R(16, 81)**R(-3, 4))))
    q.append(('m', 'Simplify: 3√2 + 5√2 − √8.', P(3*sqrt(2)+5*sqrt(2)-sqrt(8))))
    q.append(('m', 'Simplify: √50 − √18 + √32.', P(sqrt(50)-sqrt(18)+sqrt(32))))
    q.append(('m', 'Rationalise the denominator: 1/√5.', P(radsimp(1/sqrt(5)))))
    e = radsimp(1/(2+sqrt(3))); q.append(('h', 'Rationalise the denominator: 1/(2 + √3).', P(e)))
    e = radsimp((sqrt(5)+sqrt(2))/(sqrt(5)-sqrt(2))); assert simplify(e-(7+2*sqrt(10))/3)==0; q.append(('h', 'Rationalise and simplify: (√5 + √2)/(√5 − √2).', '(7 + 2√10)/3'))
    q.append(('h', 'Solve for x: 2^(x+1) = 32.', 'x = ' + str(solve(Eq(2**(x+1), 32), x)[0])))
    q.append(('h', 'Solve for x: 9^x = 27.', 'x = ' + str(solve(Eq(3**(2*x), 3**3), x)[0])))
    q.append(('h', 'Which is larger: ∛4 or √3? Show working.', '√3 (raise both to the 6th power: 16 < 27)'))
    return q

def L3():
    q = []
    p1, p2 = 3*x**2 - 2*x + 5, x**2 + 4*x - 1
    q.append(('e', 'Write the degree of 4x³ − 7x + 2.', str(degree(4*x**3-7*x+2, x))))
    q.append(('e', 'Write the coefficient of x² in 5x³ − 3x² + x − 9.', '−3'))
    q.append(('e', f'Add: ({P(p1)}) + ({P(p2)}).', P(expand(p1+p2))))
    q.append(('e', f'Subtract ({P(p2)}) from ({P(p1)}).', P(expand(p1-p2))))
    q.append(('e', 'Find the value of 2x² − 3x + 1 when x = 2.', str((2*x**2-3*x+1).subs(x, 2))))
    q.append(('m', 'Multiply: (2x + 3)(x − 4).', P(expand((2*x+3)*(x-4)))))
    q.append(('m', 'Multiply: (x² + 2x − 1)(x + 3).', P(expand((x**2+2*x-1)*(x+3)))))
    q.append(('m', 'Divide 6x³ − 9x² + 3x by 3x.', P(expand((6*x**3-9*x**2+3*x)/(3*x)))))
    q.append(('m', 'Find the value of a²b − ab² when a = 3, b = −2.', str((a**2*b-a*b**2).subs({a: 3, b: -2}))))
    qq, rr = div(2*x**3 + 3*x**2 - x + 5, x + 2)
    q.append(('m', 'Divide 2x³ + 3x² − x + 5 by (x + 2). Give the quotient and remainder.', f'Quotient {P(qq)}, remainder {rr}'))
    q.append(('m', 'Find the zero of the polynomial 3x − 7.', 'x = 7/3'))
    q.append(('h', 'Find the remainder when x³ − 4x² + 2x + 1 is divided by (x − 3), without long division.', str((x**3-4*x**2+2*x+1).subs(x, 3))))
    k = symbols('k'); kk = solve((x**3 + k*x**2 - 2*x + 8).subs(x, -2), k)[0]
    q.append(('h', 'For what value of k is (x + 2) a factor of x³ + kx² − 2x + 8?', f'k = {kk}'))
    q.append(('h', 'Find the product (a + b)(a² − ab + b²).', P(expand((a+b)*(a**2-a*b+b**2)))))
    q.append(('h', 'The sum of two polynomials is 5x² − x + 3. One is 2x² + 4x − 1. Find the other.', P(expand(5*x**2-x+3-(2*x**2+4*x-1)))))
    q.append(('h', 'If p(x) = x² − 5x + 6, find p(2) + p(3) + p(0).', str(sum((x**2-5*x+6).subs(x, v) for v in (2, 3, 0)))))
    return q

def L4():
    q = []
    q.append(('e', 'Expand (x + 5)².', P(expand((x+5)**2))))
    q.append(('e', 'Expand (2a − 3)².', P(expand((2*a-3)**2))))
    q.append(('e', 'Expand (x + 7)(x − 7).', P(expand((x+7)*(x-7)))))
    q.append(('e', 'Use an identity to find 102².', str(102**2)))
    q.append(('e', 'Factorise x² − 49.', P(factor(x**2-49))))
    q.append(('m', 'Factorise x² + 9x + 20.', P(factor(x**2+9*x+20))))
    q.append(('m', 'Factorise x² − 5x − 24.', P(factor(x**2-5*x-24))))
    q.append(('m', 'Factorise 6x² + 7x + 2.', P(factor(6*x**2+7*x+2))))
    q.append(('m', 'Factorise 27a³ − 8.', P(factor(27*a**3-8))))
    q.append(('m', 'Find 98 × 102 using an identity.', str(98*102)))
    q.append(('m', 'Expand (x + 2)³.', P(expand((x+2)**3))))
    q.append(('h', 'Find the HCF of x² − 4 and x² + 4x + 4.', P(gcd(x**2-4, x**2+4*x+4))))
    q.append(('h', 'Find the LCM of x² − 1 and x² + 2x + 1.', P(factor(lcm(x**2-1, x**2+2*x+1)))))
    q.append(('h', 'If a + b = 9 and ab = 14, find a² + b².', str(9**2 - 2*14)))
    q.append(('h', 'If x − 1/x = 4, find x² + 1/x².', str(4**2 + 2)))
    e = factor(together((x+3)/(x**2-9) + 1/(x+3)))
    q.append(('h', 'Simplify: (x + 3)/(x² − 9) + 1/(x + 3).', P(e)))
    return q

def L5():
    q = []
    q.append(('e', 'Solve: 3x + 7 = 22.', 'x = ' + str(solve(3*x+7-22, x)[0])))
    q.append(('e', 'Solve: 5x − 3 = 2x + 9.', 'x = ' + str(solve(5*x-3-2*x-9, x)[0])))
    q.append(('e', 'Solve: x/4 + 2 = 5.', 'x = ' + str(solve(x/4+2-5, x)[0])))
    q.append(('e', 'Is (2, 1) a solution of 3x − 2y = 4?', 'Yes (6 − 2 = 4)'))
    q.append(('e', 'Write the linear equation: "a number increased by 9 is 25". Solve it.', 'x + 9 = 25, x = 16'))
    q.append(('m', 'Solve: (2x − 1)/3 − (x + 2)/4 = 1.', 'x = ' + str(solve((2*x-1)/3-(x+2)/4-1, x)[0])))
    s = solve([x+y-10, x-y-4], [x, y]); q.append(('m', 'Solve: x + y = 10, x − y = 4.', f'x = {s[x]}, y = {s[y]}'))
    s = solve([2*x+3*y-12, x-y-1], [x, y]); q.append(('m', 'Solve by substitution: 2x + 3y = 12, x − y = 1.', f'x = {s[x]}, y = {s[y]}'))
    s = solve([3*x+2*y-11, 2*x-3*y+10], [x, y]); q.append(('m', 'Solve by elimination: 3x + 2y = 11, 2x − 3y = −10.', f'x = {s[x]}, y = {s[y]}'))
    q.append(('m', 'Find two points on the line 2x + y = 6 and say where it meets the axes.', '(0, 6) and (3, 0)'))
    q.append(('m', 'The sum of two numbers is 45 and their difference is 13. Find them.', '29 and 16'))
    q.append(('h', 'A father is 3 times as old as his son. In 12 years he will be twice as old. Find their ages.', f'Son {solve(3*x+12-2*(x+12), x)[0]}, father {3*solve(3*x+12-2*(x+12), x)[0]}'))
    s = solve([x+y-9, 10*y+x-(10*x+y)-27], [x, y]); q.append(('h', 'The digits of a two-digit number add to 9. Reversing them increases the number by 27. Find the number.', str(10*s[x]+s[y])))
    s = solve([2*(x+y)-40, x-y-4], [x, y]); q.append(('h', 'A rectangle has perimeter 40 cm and its length is 4 cm more than its breadth. Find its area.', f'{s[x]*s[y]} cm²'))
    s = solve([x+y-50, 5*x+10*y-350], [x, y]); q.append(('h', 'A purse has 50 coins of ₹5 and ₹10 worth ₹350. How many of each?', f'{s[x]} coins of ₹5, {s[y]} coins of ₹10'))
    q.append(('h', 'For what value of k does 2x + ky = 5, 4x + 6y = 10 have infinitely many solutions?', 'k = 3'))
    return q

def L6():
    q = []
    q.append(('e', 'Is x² − 3x + 2 = 0 a quadratic equation?', 'Yes (degree 2)'))
    q.append(('e', 'Solve: x² − 16 = 0.', ', '.join(f'x = {v}' for v in solve(x**2-16, x))))
    q.append(('e', 'Solve: x² − 5x = 0.', ', '.join(f'x = {v}' for v in solve(x**2-5*x, x))))
    q.append(('e', 'Solve by factorisation: x² + 7x + 12 = 0.', ', '.join(f'x = {v}' for v in solve(x**2+7*x+12, x))))
    q.append(('e', 'Find the discriminant of x² + 4x + 5 = 0.', str(4**2-4*5)))
    q.append(('m', 'Solve: 2x² − 7x + 3 = 0.', ', '.join(f'x = {v}' for v in solve(2*x**2-7*x+3, x))))
    q.append(('m', 'Solve: 3x² + 5x − 2 = 0.', ', '.join(f'x = {v}' for v in solve(3*x**2+5*x-2, x))))
    q.append(('m', 'Solve with the quadratic formula: x² − 4x + 1 = 0.', ', '.join(f'x = {P(v)}' for v in solve(x**2-4*x+1, x))))
    q.append(('m', 'Without solving, state the nature of the roots of 4x² − 12x + 9 = 0.', 'Equal (D = 0)'))
    q.append(('m', 'Without solving, state the nature of the roots of 2x² + 3x + 5 = 0.', f'No real roots (D = {9-40})'))
    k = symbols('k'); kv = solve(36-4*k*1, k)[0]
    q.append(('m', 'Find k so that kx² + 6x + 1 = 0 has equal roots.', f'k = {kv}'))
    s = [v for v in solve(x*(x+1)-132, x) if v > 0][0]; q.append(('h', 'The product of two consecutive positive integers is 132. Find them.', f'{s} and {s+1}'))
    s = [v for v in solve(x*(x-3)-40, x) if v > 0][0]; q.append(('h', 'A rectangle is 3 m shorter in breadth than its length, and its area is 40 m². Find its sides.', f'{s} m by {s-3} m'))
    s = [v for v in solve(x**2+(x+7)**2-13**2, x) if v > 0][0]; q.append(('h', 'The two shorter sides of a right triangle differ by 7 cm and the hypotenuse is 13 cm. Find them.', f'{s} cm and {s+7} cm'))
    s = [v for v in solve(x+1/x-R(26, 5), x)]; q.append(('h', 'The sum of a number and its reciprocal is 26/5. Find the number.', ' or '.join(str(v) for v in s)))
    s = [v for v in solve(x**2+(x+2)**2-202, x) if v > 0][0]; q.append(('h', 'The sum of the squares of two consecutive odd numbers is 202. Find them.', f'{s} and {s+2}'))
    return q

TITLES = {1: 'Number Systems', 2: 'Exponents and Radicals', 3: 'Algebraic Expressions and Polynomials', 4: 'Special Products and Factorisation', 5: 'Linear Equations', 6: 'Quadratic Equations'}
if __name__ == '__main__':
    for n, f in ((1, L1), (2, L2), (3, L3), (4, L4), (5, L5), (6, L6)):
        qs = f(); print(n, render(n, TITLES[n], qs), 'questions')
        for _, qq, aa in qs: print('   ', qq[:60], '→', aa)
