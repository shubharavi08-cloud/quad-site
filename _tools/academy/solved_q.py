from manim import *

BOARD = "#1f3b33"; CHALK = "#f4f1e8"; YEL = "#f2c94c"; CYAN = "#5fd3e6"; PINK = "#ff8fa3"; GRN = "#7ee08a"
config.background_color = BOARD
LOGO = "/home/claude/quad-site/quad_logo.jpg"


class SolvedQ(Scene):
    def cap(self, text, dur):
        """caption strip at the bottom — the narration the voice will read"""
        box = RoundedRectangle(corner_radius=0.15, width=13.2, height=0.9, fill_color="#0d1f1a", fill_opacity=0.92, stroke_width=0).to_edge(DOWN, buff=0.15)
        t = Text(text, font="DejaVu Sans", font_size=30, color=CHALK).move_to(box)
        if t.width > 12.6: t.scale_to_fit_width(12.6)
        g = VGroup(box, t)
        if getattr(self, "_cap", None): self.remove(self._cap)
        self.add(g); self._cap = g
        self.wait(dur)

    def construct(self):
        # --- title card
        logo = ImageMobject(LOGO).scale_to_fit_height(1.0).to_corner(UL, buff=0.25)
        tag = Text("QUAD Academy by OSH", font="DejaVu Sans", weight=BOLD, font_size=24, color=YEL).next_to(logo, RIGHT, buff=0.25)
        t1 = Text("NIOS Maths 211 · Lesson 6", font="DejaVu Sans", font_size=40, color=CYAN)
        t2 = Text("Solved Problem: Quadratic Equations", font="DejaVu Sans", weight=BOLD, font_size=46, color=CHALK).next_to(t1, DOWN, buff=0.35)
        VGroup(t1, t2).move_to(UP * 0.3)
        self.play(FadeIn(logo), Write(tag), run_time=1)
        self.play(Write(t1), Write(t2), run_time=1.6)
        self.cap("Today we solve one exam question, step by step.", 2.2)
        self.play(FadeOut(t1), FadeOut(t2))

        # --- the question
        q = MathTex(r"\text{Solve: }\; 2x^2 - 7x + 3 = 0", color=CHALK, font_size=60).move_to(UP * 2.0).to_edge(LEFT, buff=1.2)
        self.play(Write(q), run_time=1.5)
        self.cap("Solve 2x² − 7x + 3 = 0 by splitting the middle term.", 3)

        # --- step 1: product a·c
        s1 = MathTex(r"a\cdot c = 2 \times 3 = 6", color=YEL, font_size=50).next_to(q, DOWN, buff=0.6).align_to(q, LEFT)
        self.play(Write(s1)); self.cap("Step 1: multiply a and c. 2 × 3 = 6.", 2.6)
        s1b = MathTex(r"-6 \times -1 = 6, \quad -6 + (-1) = -7", color=CYAN, font_size=46).next_to(s1, DOWN, buff=0.35).align_to(q, LEFT)
        self.play(Write(s1b)); self.cap("Find two numbers: product 6, sum −7. They are −6 and −1.", 3.2)

        # --- step 2: split and group
        self.play(FadeOut(s1), FadeOut(s1b))
        s2 = MathTex(r"2x^2", r"-6x", r"-x", r"+3 = 0", color=CHALK, font_size=56).next_to(q, DOWN, buff=0.6).align_to(q, LEFT)
        s2[1].set_color(PINK); s2[2].set_color(PINK)
        self.play(TransformFromCopy(q, s2)); self.cap("Step 2: write −7x as −6x − x.", 2.6)
        s3 = MathTex(r"2x(x-3) - 1(x-3) = 0", color=CHALK, font_size=56).next_to(s2, DOWN, buff=0.4).align_to(q, LEFT)
        self.play(Write(s3)); self.cap("Take 2x common from the first pair, and −1 from the second pair.", 3.2)
        u1 = SurroundingRectangle(s3[0][2:7], color=GRN, buff=0.06); u2 = SurroundingRectangle(s3[0][9:14], color=GRN, buff=0.06)
        self.play(Create(u1), Create(u2)); self.cap("See? (x − 3) appears in both parts.", 2.4)
        s4 = MathTex(r"(2x-1)(x-3) = 0", color=YEL, font_size=60).next_to(s3, DOWN, buff=0.4).align_to(q, LEFT)
        self.play(FadeOut(u1), FadeOut(u2), Write(s4)); self.cap("So the equation becomes (2x − 1)(x − 3) = 0.", 3)

        # --- step 3: roots
        self.play(FadeOut(s2), FadeOut(s3), s4.animate.next_to(q, DOWN, buff=0.6).align_to(q, LEFT))
        r1 = MathTex(r"2x-1=0 \Rightarrow x=\dfrac{1}{2}", color=CHALK, font_size=54)
        r2 = MathTex(r"x-3=0 \Rightarrow x=3", color=CHALK, font_size=54)
        VGroup(r1, r2).arrange(DOWN, buff=0.35, aligned_edge=LEFT).next_to(s4, DOWN, buff=0.45).align_to(q, LEFT)
        self.play(Write(r1)); self.cap("If a product is zero, one factor is zero. 2x − 1 = 0 gives x = one half.", 3.4)
        self.play(Write(r2)); self.cap("And x − 3 = 0 gives x = 3.", 2.2)
        ans = MathTex(r"x = \dfrac{1}{2}\ \text{ or }\ x = 3", color=BOARD, font_size=60)
        bg = SurroundingRectangle(ans, color=YEL, fill_color=YEL, fill_opacity=1, buff=0.25, corner_radius=0.15)
        VGroup(bg, ans).next_to(VGroup(r1, r2), RIGHT, buff=0.9)
        self.play(FadeIn(bg), Write(ans)); self.cap("Answer: x = one half or x = 3.", 2.4)

        # --- check with the formula
        self.play(*[FadeOut(m) for m in (s4, r1, r2)], VGroup(bg, ans).animate.scale(0.7).move_to(RIGHT * 4.6 + DOWN * 1.9))
        c1 = MathTex(r"D = b^2 - 4ac = 49 - 24 = 25", color=CYAN, font_size=46).next_to(q, DOWN, buff=0.45).align_to(q, LEFT)
        c2 = MathTex(r"x = \dfrac{-b \pm \sqrt{D}}{2a} = \dfrac{7 \pm 5}{4}", color=CHALK, font_size=50).next_to(c1, DOWN, buff=0.3).align_to(q, LEFT)
        c3 = MathTex(r"= \dfrac{12}{4} = 3 \quad \text{or} \quad \dfrac{2}{4} = \dfrac{1}{2}\ \checkmark", color=GRN, font_size=48).next_to(c2, DOWN, buff=0.3).align_to(q, LEFT)
        self.play(Write(c1)); self.cap("Let us check with the formula. D = 49 − 24 = 25.", 3)
        self.play(Write(c2)); self.cap("x = 7 plus or minus 5, all over 4.", 2.4)
        self.play(Write(c3)); self.cap("That gives 3 and one half — the same answers. Correct!", 3)

        # --- end card
        self.play(*[FadeOut(m) for m in (q, c1, c2, c3, bg, ans, self._cap)])
        e1 = Text("Your turn!", font="DejaVu Sans", weight=BOLD, font_size=56, color=YEL)
        e2 = MathTex(r"\text{Solve } 3x^2 - 5x + 2 = 0", color=CHALK, font_size=56).next_to(e1, DOWN, buff=0.4)
        e3 = Text("Write your answer in the comments · Practice free at quadacademy.org", font="DejaVu Sans", font_size=28, color=CYAN).next_to(e2, DOWN, buff=0.5)
        self.play(Write(e1), Write(e2)); self.play(FadeIn(e3))
        self.cap("Your turn: solve 3x² − 5x + 2 = 0. Write your answer in the comments!", 3.5)
