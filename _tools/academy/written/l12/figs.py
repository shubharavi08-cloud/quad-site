import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

A = np.array([1.2, 4.2]); B = np.array([0, 0]); C = np.array([6, 0])
BLUE, ORANGE, GREEN, RED = '#1f4e9c', '#d9822b', '#2e8b57', '#7a1f1f'


def base(ax, P=None, lab='ABC'):
    P = P or (A, B, C)
    X = np.array(list(P) + [P[0]])
    ax.plot(X[:, 0], X[:, 1], color=BLUE, lw=2.2)
    c = sum(P) / 3
    for p, l in zip(P, lab):
        d = (p - c) / np.linalg.norm(p - c) * 0.32
        ax.text(*(p + d), l, fontsize=15, ha='center', va='center', weight='bold')


def fin(ax, t, fn):
    ax.set_aspect('equal'); ax.axis('off')
    ax.set_title(t, fontsize=15, weight='bold', color=RED, pad=22)
    plt.savefig(fn, dpi=150, bbox_inches='tight'); plt.close()


def circumcentre(A, B, C):
    d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]))
    ux = ((A @ A) * (B[1] - C[1]) + (B @ B) * (C[1] - A[1]) + (C @ C) * (A[1] - B[1])) / d
    uy = ((A @ A) * (C[0] - B[0]) + (B @ B) * (A[0] - C[0]) + (C @ C) * (B[0] - A[0])) / d
    return np.array([ux, uy])


def foot(P, Q, R):
    d = R - Q
    return Q + d * ((P - Q) @ d) / (d @ d)


a, b, c = np.linalg.norm(B - C), np.linalg.norm(A - C), np.linalg.norm(A - B)

# 1 incentre
I = (a * A + b * B + c * C) / (a + b + c)
fig, ax = plt.subplots(figsize=(6, 4.8)); base(ax)
for P in (A, B, C):
    ax.plot([P[0], I[0]], [P[1], I[1]], '--', color=ORANGE, lw=1.6)
ax.add_patch(plt.Circle(I, abs(I[1]), fill=False, color=GREEN, lw=2))
ax.plot(*I, 'o', color='k'); ax.text(I[0] + .15, I[1] + .12, 'I', fontsize=14, weight='bold')
fin(ax, 'Angle bisectors meet at the INCENTRE I\n(centre of the incircle)', 'incentre.png')

# 2 circumcentre
O = circumcentre(A, B, C); R = np.linalg.norm(A - O)
fig, ax = plt.subplots(figsize=(6, 5.8)); base(ax)
for P, Q in ((A, B), (B, C), (C, A)):
    M = (P + Q) / 2
    ax.plot([M[0], O[0]], [M[1], O[1]], '--', color=ORANGE, lw=1.6); ax.plot(*M, 's', ms=5, color=ORANGE)
ax.add_patch(plt.Circle(O, R, fill=False, color=GREEN, lw=2))
ax.plot(*O, 'o', color='k'); ax.text(O[0] + .15, O[1] + .12, 'O', fontsize=14, weight='bold')
fin(ax, 'Perpendicular bisectors meet at the CIRCUMCENTRE O\n(centre of the circumcircle)', 'circumcentre.png')

# 3 orthocentre
H = A + B + C - 2 * O
fig, ax = plt.subplots(figsize=(6, 4.8)); base(ax)
for P, Q, R_ in ((A, B, C), (B, C, A), (C, A, B)):
    F = foot(P, Q, R_)
    ax.plot([P[0], F[0]], [P[1], F[1]], '--', color=ORANGE, lw=1.6); ax.plot(*F, 's', ms=5, color=ORANGE)
ax.plot(*H, 'o', color='k'); ax.text(H[0] + .15, H[1] + .12, 'H', fontsize=14, weight='bold')
fin(ax, 'Altitudes meet at the ORTHOCENTRE H', 'orthocentre.png')

# 4 centroid
G = (A + B + C) / 3
fig, ax = plt.subplots(figsize=(6, 4.8)); base(ax)
for P, (Q, R_), l in ((A, (B, C), 'D'), (B, (C, A), 'E'), (C, (A, B), 'F')):
    M = (Q + R_) / 2
    ax.plot([P[0], M[0]], [P[1], M[1]], '--', color=ORANGE, lw=1.6); ax.plot(*M, 'o', ms=5, color=ORANGE)
    ax.text(M[0] + .12, M[1] - .3 if l == 'D' else M[1] + .1, l, fontsize=13, weight='bold')
ax.plot(*G, 'o', color='k'); ax.text(G[0] + .15, G[1] + .15, 'G', fontsize=14, weight='bold')
ax.text(0.6, -0.9, 'AG : GD = 2 : 1', fontsize=13, color=RED)
fin(ax, 'Medians meet at the CENTROID G', 'centroid.png')

# 5 where the circumcentre / orthocentre sit: acute, right, obtuse
fig, axs = plt.subplots(1, 3, figsize=(13, 4.6))
for ax, (P, t) in zip(axs, (((np.array([2., 3.5]), np.array([0., 0]), np.array([4.5, 0])), 'Acute: O and H inside'),
                            ((np.array([0., 3.]), np.array([0., 0]), np.array([4., 0])), 'Right: O at mid-point of\nhypotenuse, H at right-angle vertex'),
                            ((np.array([-0.9, 2.6]), np.array([0., 0]), np.array([4.5, 0])), 'Obtuse: O and H outside'))):
    base(ax, P)
    O5 = circumcentre(*P); H5 = sum(P) - 2 * O5
    ax.add_patch(plt.Circle(O5, np.linalg.norm(P[0] - O5), fill=False, color=GREEN, lw=1.6, ls=':'))
    ax.plot(*O5, 'o', color=GREEN); ax.text(O5[0] + .12, O5[1] + .12, 'O', fontsize=13, weight='bold', color=GREEN)
    ax.plot(*H5, 's', color=ORANGE); ax.text(H5[0] - .4, H5[1] - .1, 'H', fontsize=13, weight='bold', color=ORANGE)
    ax.set_aspect('equal'); ax.axis('off'); ax.set_title(t, fontsize=13, weight='bold', color=RED, pad=14)
plt.savefig('positions.png', dpi=140, bbox_inches='tight'); plt.close()
print('I', I, 'O', O, 'H', H, 'G', G)
