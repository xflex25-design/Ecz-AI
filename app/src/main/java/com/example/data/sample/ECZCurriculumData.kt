package com.example.data.sample

import com.example.data.models.BestSixResult
import com.example.data.models.ECZGradeLevel
import com.example.data.models.ECZPastPaper
import com.example.data.models.FormulaCard
import com.example.data.models.MarkingStep
import com.example.data.models.PastPaperQuestion
import com.example.data.models.SubjectGradeInput

object ECZCurriculumData {

    val revisionFormulas: List<FormulaCard> = emptyList()

    private val g12Math2023P1Questions = listOf(
        PastPaperQuestion(
            id = "g12_math_2023_p1_q1",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 1",
            marks = 2,
            topic = "Indices & Powers",
            questionText = "Evaluate 27^(2/3) + 3^0.",
            options = listOf("10", "9", "7", "28"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "10",
            stepByStepExplanation = "Step 1: Express 27 as 3^3: (3^3)^(2/3) = 3^2 = 9.\nStep 2: Any non-zero base to power 0 equals 1: 3^0 = 1.\nStep 3: 9 + 1 = 10.",
            steps = listOf(
                MarkingStep(1, "Simplify fractional index", "27^(2/3) = (3^3)^(2/3) = 3^2 = 9", "M1"),
                MarkingStep(2, "Zero index rule", "3^0 = 1", "B1"),
                MarkingStep(3, "Final sum", "9 + 1 = 10", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q2",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 2",
            marks = 2,
            topic = "Algebraic Expansions",
            questionText = "Simplify (3x - y)^2 - (3x + y)^2.",
            options = listOf("-12xy", "12xy", "0", "-6xy"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "-12xy",
            stepByStepExplanation = "Using difference of two squares a^2 - b^2 = (a - b)(a + b):\n[(3x - y) - (3x + y)][(3x - y) + (3x + y)] = (-2y)(6x) = -12xy.",
            steps = listOf(
                MarkingStep(1, "Difference of two squares", "[(3x - y) - (3x + y)][(3x - y) + (3x + y)] = (-2y)(6x)", "M1"),
                MarkingStep(2, "Accurate simplification", "-12xy", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q3",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 3",
            marks = 2,
            topic = "Vectors in 2D",
            questionText = "Given that vector a = (3, -4), find the unit vector in the direction of vector a.",
            options = listOf("1/5 (3, -4)", "(3/25, -4/25)", "(1/3, -1/4)", "5 (3, -4)"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "1/5 (3, -4) or (3/5, -4/5)",
            stepByStepExplanation = "Step 1: Compute magnitude |a| = √(3^2 + (-4)^2) = √25 = 5.\nStep 2: Unit vector = a / |a| = 1/5 (3, -4).",
            steps = listOf(
                MarkingStep(1, "Calculate magnitude", "|a| = √(3^2 + (-4)^2) = 5", "M1"),
                MarkingStep(2, "Unit vector formula", "a / |a| = 1/5 (3, -4)", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q4",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 4",
            marks = 2,
            topic = "Exponential Equations",
            questionText = "Solve the equation 2^(2x - 1) = 1/32.",
            options = listOf("x = -2", "x = 2", "x = -3", "x = 3"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "x = -2",
            stepByStepExplanation = "Step 1: Express 1/32 as 2^(-5).\nStep 2: Equate powers: 2x - 1 = -5 => 2x = -4 => x = -2.",
            steps = listOf(
                MarkingStep(1, "Express RHS as power of 2", "1/32 = 2^(-5)", "M1"),
                MarkingStep(2, "Equate exponents and solve", "2x - 1 = -5 => x = -2", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q5",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 5",
            marks = 4,
            topic = "Arithmetic Progressions",
            questionText = "The third term of an Arithmetic Progression (AP) is 10 and the seventh term is 26. Find:\n(a) The first term 'a' and common difference 'd'.\n(b) The sum of the first 15 terms (S_15).",
            options = listOf("a = 2, d = 4, S_15 = 450", "a = 4, d = 2, S_15 = 360", "a = 2, d = 3, S_15 = 345", "a = 1, d = 4, S_15 = 435"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "a = 2, d = 4; S_15 = 450",
            stepByStepExplanation = "T_3 = a + 2d = 10 and T_7 = a + 6d = 26.\nSubtracting gives 4d = 16 => d = 4 and a = 2.\nS_15 = 15/2 [2(2) + 14(4)] = 15/2 * 60 = 450.",
            steps = listOf(
                MarkingStep(1, "Form simultaneous equations", "a + 2d = 10, a + 6d = 26", "M1"),
                MarkingStep(2, "Solve for d and a", "4d = 16 => d = 4, a = 2", "A1"),
                MarkingStep(3, "Sum formula substitution", "S_15 = 15/2 [4 + 56]", "M1"),
                MarkingStep(4, "Evaluate sum", "S_15 = 450", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q6",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 6",
            marks = 2,
            topic = "Matrices & Determinants",
            questionText = "Given that matrix M = [[4, 2], [k, 3]] is singular, find the value of k.",
            options = listOf("6", "12", "-6", "2"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "k = 6",
            stepByStepExplanation = "A singular matrix has determinant equal to 0.\ndet(M) = (4)(3) - (2)(k) = 0 => 12 - 2k = 0 => k = 6.",
            steps = listOf(
                MarkingStep(1, "Set determinant to zero", "4(3) - 2k = 0", "M1"),
                MarkingStep(2, "Solve for k", "k = 6", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q7",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 7",
            marks = 3,
            topic = "Sets & Venn Diagrams",
            questionText = "In a class of 40 pupils, 25 study Biology, 20 study Chemistry, and 5 study neither subject. How many pupils study both Biology and Chemistry?",
            options = listOf("10", "5", "15", "20"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "10 pupils",
            stepByStepExplanation = "Pupils studying at least one subject = 40 - 5 = 35.\nn(B ∪ C) = n(B) + n(C) - n(B ∩ C)\n35 = 25 + 20 - x => x = 45 - 35 = 10.",
            steps = listOf(
                MarkingStep(1, "Find union size", "n(B ∪ C) = 40 - 5 = 35", "B1"),
                MarkingStep(2, "Apply inclusion-exclusion", "35 = 25 + 20 - x", "M1"),
                MarkingStep(3, "Solve for intersection", "x = 10", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q8",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 8",
            marks = 3,
            topic = "Coordinate Geometry",
            questionText = "Find the equation of the straight line passing through A(2, 5) and perpendicular to the line y = -1/2 x + 4.",
            options = listOf("y = 2x + 1", "y = -2x + 9", "y = 1/2 x + 4", "y = 2x - 1"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "y = 2x + 1",
            stepByStepExplanation = "Gradient of given line m1 = -1/2. Perpendicular gradient m2 = 2.\nUsing y - y1 = m(x - x1): y - 5 = 2(x - 2) => y = 2x + 1.",
            steps = listOf(
                MarkingStep(1, "Perpendicular gradient", "m2 = -1 / (-1/2) = 2", "B1"),
                MarkingStep(2, "Point-slope substitution", "5 = 2(2) + c => c = 1", "M1"),
                MarkingStep(3, "Equation of line", "y = 2x + 1", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q9",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 9",
            marks = 3,
            topic = "Functions",
            questionText = "Given f(x) = 3x - 5, find f^(-1)(7).",
            options = listOf("4", "16", "2", "-4"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "4",
            stepByStepExplanation = "Let y = 3x - 5 => x = (y + 5)/3, so f^(-1)(x) = (x + 5)/3.\nf^(-1)(7) = (7 + 5)/3 = 12/3 = 4.",
            steps = listOf(
                MarkingStep(1, "Find inverse function", "f^(-1)(x) = (x + 5)/3", "M1"),
                MarkingStep(2, "Substitute x = 7", "(7 + 5)/3", "M1"),
                MarkingStep(3, "Final value", "4", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p1_q10",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 10",
            marks = 3,
            topic = "Calculus (Differentiation)",
            questionText = "Find the gradient of the curve y = x^3 - 4x + 2 at the point where x = 2.",
            options = listOf("8", "12", "2", "4"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "8",
            stepByStepExplanation = "Differentiate: dy/dx = 3x^2 - 4.\nAt x = 2: dy/dx = 3(2)^2 - 4 = 12 - 4 = 8.",
            steps = listOf(
                MarkingStep(1, "Differentiate curve", "dy/dx = 3x^2 - 4", "M1"),
                MarkingStep(2, "Substitute x = 2", "3(2)^2 - 4", "M1"),
                MarkingStep(3, "Evaluate gradient", "8", "A1")
            )
        )
    )

    private val g12Math2023P2Questions = listOf(
        PastPaperQuestion(
            id = "g12_math_2023_p2_q1",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 2",
            section = "Section A",
            questionNumber = "Question 1",
            marks = 6,
            topic = "Quadratic Equations",
            questionText = "Solve the equation 3x^2 - 7x - 5 = 0, giving your answers correct to 2 decimal places.",
            options = listOf("x = 2.91 or x = -0.57", "x = 3.12 or x = -0.45", "x = 2.85 or x = -0.62", "x = 1.95 or x = -1.25"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "x = 2.91 or x = -0.57",
            stepByStepExplanation = "Using quadratic formula x = [-b ± √(b^2 - 4ac)] / (2a) with a = 3, b = -7, c = -5:\nx = (7 ± √109) / 6 = (7 ± 10.4403) / 6\nx = 2.91 or x = -0.57.",
            steps = listOf(
                MarkingStep(1, "Formula substitution", "x = [7 ± √((-7)^2 - 4(3)(-5))] / 6", "M1"),
                MarkingStep(2, "Discriminant calculation", "b^2 - 4ac = 49 + 60 = 109", "M1"),
                MarkingStep(3, "First root to 2 d.p.", "x = 2.91", "A1"),
                MarkingStep(4, "Second root to 2 d.p.", "x = -0.57", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p2_q2",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 2",
            section = "Section A",
            questionNumber = "Question 2",
            marks = 7,
            topic = "Trigonometry & Cosine Rule",
            questionText = "In triangle ABC, AB = 8 cm, BC = 11 cm, and angle ABC = 65°.\nCalculate:\n(a) The area of triangle ABC [2 marks].\n(b) The length AC, correct to 2 decimal places [3 marks].\n(c) The shortest distance from B to AC [2 marks].",
            options = listOf("Area = 39.88 cm^2, AC = 10.52 cm, Shortest dist = 7.58 cm", "Area = 44.00 cm^2, AC = 11.20 cm, Shortest dist = 8.12 cm", "Area = 36.50 cm^2, AC = 9.80 cm, Shortest dist = 7.10 cm", "Area = 40.15 cm^2, AC = 10.85 cm, Shortest dist = 7.40 cm"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "Area = 39.88 cm^2, AC = 10.52 cm, Shortest dist = 7.58 cm",
            stepByStepExplanation = "(a) Area = 1/2 * 8 * 11 * sin(65°) = 39.88 cm^2.\n(b) AC^2 = 8^2 + 11^2 - 2(8)(11)cos(65°) = 110.62 => AC = 10.52 cm.\n(c) h = (2 * Area) / AC = 79.76 / 10.52 = 7.58 cm.",
            steps = listOf(
                MarkingStep(1, "Area formula", "Area = 1/2 * 8 * 11 * sin(65°) = 39.88 cm^2", "M1"),
                MarkingStep(2, "Cosine rule", "AC^2 = 64 + 121 - 176 cos(65°) = 110.62", "M1"),
                MarkingStep(3, "Length AC", "AC = 10.52 cm", "A1"),
                MarkingStep(4, "Shortest distance", "h = (2 * 39.88) / 10.52 = 7.58 cm", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2023_p2_q3",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2023,
            paper = "Paper 2",
            section = "Section A",
            questionNumber = "Question 3",
            marks = 5,
            topic = "Probability",
            questionText = "A bag contains 5 red balls and 3 blue balls. Two balls are drawn at random one after the other without replacement. Calculate the probability that both balls are of the same colour.",
            options = listOf("13/28", "15/28", "17/32", "5/14"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "13/28",
            stepByStepExplanation = "P(RR) = (5/8) * (4/7) = 20/56.\nP(BB) = (3/8) * (2/7) = 6/56.\nP(Same colour) = 20/56 + 6/56 = 26/56 = 13/28.",
            steps = listOf(
                MarkingStep(1, "Both red probability", "P(RR) = (5/8)*(4/7) = 20/56", "M1"),
                MarkingStep(2, "Both blue probability", "P(BB) = (3/8)*(2/7) = 6/56", "M1"),
                MarkingStep(3, "Combined simplified probability", "26/56 = 13/28", "A1")
            )
        )
    )

    private val g12Math2022P1Questions = listOf(
        PastPaperQuestion(
            id = "g12_math_2022_p1_q1",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2022,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 1",
            marks = 2,
            topic = "Algebraic Factorisation",
            questionText = "Factorise completely 2x^2 - 18.",
            options = listOf("2(x - 3)(x + 3)", "2(x - 9)(x + 1)", "(2x - 6)(x + 3)", "2(x - 3)^2"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "2(x - 3)(x + 3)",
            stepByStepExplanation = "Step 1: Factor out 2: 2(x^2 - 9).\nStep 2: Apply difference of two squares: 2(x - 3)(x + 3).",
            steps = listOf(
                MarkingStep(1, "Common factor", "2(x^2 - 9)", "M1"),
                MarkingStep(2, "Difference of squares", "2(x - 3)(x + 3)", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2022_p1_q2",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2022,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 2",
            marks = 3,
            topic = "Variation",
            questionText = "y varies directly as the square of x. Given that y = 36 when x = 3, find the value of y when x = 5.",
            options = listOf("100", "60", "25", "75"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "100",
            stepByStepExplanation = "y = kx^2. Substituting y = 36, x = 3 gives 36 = 9k => k = 4.\nWhen x = 5: y = 4 * 5^2 = 4 * 25 = 100.",
            steps = listOf(
                MarkingStep(1, "Find constant k", "36 = k(3^2) => k = 4", "M1"),
                MarkingStep(2, "Substitute x = 5", "y = 4(5^2) = 100", "A1")
            )
        ),
        PastPaperQuestion(
            id = "g12_math_2022_p1_q3",
            gradeLevel = ECZGradeLevel.GRADE_12,
            subject = "Mathematics",
            year = 2022,
            paper = "Paper 1",
            section = "Section A",
            questionNumber = "Question 3",
            marks = 3,
            topic = "Mensuration (Circle Sectors)",
            questionText = "A sector of a circle of radius 7 cm has an angle of 90° at the centre. Taking pi = 22/7, calculate the area of the sector.",
            options = listOf("38.5 cm^2", "77 cm^2", "154 cm^2", "19.25 cm^2"),
            correctAnswerIndex = 0,
            markingSchemeAnswer = "38.5 cm^2",
            stepByStepExplanation = "Area = (90/360) * (22/7) * 7^2 = (1/4) * 22 * 7 = 154 / 4 = 38.5 cm^2.",
            steps = listOf(
                MarkingStep(1, "Sector area formula", "(90/360) * (22/7) * 7 * 7", "M1"),
                MarkingStep(2, "Evaluate area", "38.5 cm^2", "A1")
            )
        )
    )

    val pastPapers: List<ECZPastPaper> = listOf(
        ECZPastPaper(
            id = "g12_math_2023_p1",
            title = "2023 Mathematics Paper 1 (Non-Calculator)",
            subject = "Mathematics",
            gradeLevel = ECZGradeLevel.GRADE_12,
            year = 2023,
            paper = "Paper 1",
            paperCode = "4024/1",
            duration = "2 hours",
            totalMarks = 80,
            instructions = "Answer all questions. Write your answers in the spaces provided. Omission of essential working will result in loss of marks. Electronic calculators must NOT be used in this paper.",
            questions = g12Math2023P1Questions,
            fileSize = "2.1 MB"
        ),
        ECZPastPaper(
            id = "g12_math_2023_p2",
            title = "2023 Mathematics Paper 2 (Calculator Allowed)",
            subject = "Mathematics",
            gradeLevel = ECZGradeLevel.GRADE_12,
            year = 2023,
            paper = "Paper 2",
            paperCode = "4024/2",
            duration = "2 hours 30 mins",
            totalMarks = 100,
            instructions = "Answer all questions in Section A and any four questions from Section B. Silent non-programmable electronic calculators may be used.",
            questions = g12Math2023P2Questions,
            fileSize = "2.8 MB"
        ),
        ECZPastPaper(
            id = "g12_math_2022_p1",
            title = "2022 Mathematics Paper 1 (Non-Calculator)",
            subject = "Mathematics",
            gradeLevel = ECZGradeLevel.GRADE_12,
            year = 2022,
            paper = "Paper 1",
            paperCode = "4024/1",
            duration = "2 hours",
            totalMarks = 80,
            instructions = "Answer all questions. Show all essential working clearly. Calculators are not allowed.",
            questions = g12Math2022P1Questions,
            fileSize = "1.9 MB"
        )
    )

    fun getPastPapersForGradeAndSubject(
        gradeLevel: ECZGradeLevel,
        subject: String
    ): List<ECZPastPaper> {
        return pastPapers.filter {
            it.gradeLevel == gradeLevel && it.subject.equals(subject, ignoreCase = true)
        }
    }

    fun getPastPaperById(id: String): ECZPastPaper? {
        return pastPapers.find { it.id == id }
    }

    fun calculateBestSix(inputs: List<SubjectGradeInput>): BestSixResult {
        val sorted = inputs.sortedBy { it.gradeValue }
        val bestSix = sorted.take(6)
        val total = bestSix.sumOf { it.gradeValue }

        val (qualificationLevel, eligibilitySummary) = when {
            bestSix.size < 6 -> "Incomplete Selection" to "Select at least 6 subjects to compute your official ECZ Best Six aggregate."
            total in 6..10 -> "Outstanding Distinction (6–10 Pts)" to "Exceptional performance! Eligible for premier degree faculties at UNZA and CBU."
            total in 11..16 -> "Merit Level (11–16 Pts)" to "Strong academic standing! Qualified for university degree programmes."
            total in 17..24 -> "Credit Level (17–24 Pts)" to "Solid School Certificate pass with university/college credit standing."
            total in 25..36 -> "Satisfactory Level (25–36 Pts)" to "School Certificate obtained. Eligible for TEVETA diploma programmes."
            else -> "GCE Improvement Recommended" to "Total points exceed 36. Upgrade 2 to 3 subjects to credits via GCE."
        }

        return BestSixResult(
            totalPoints = total,
            selectedSubjects = bestSix,
            eligibilitySummary = eligibilitySummary,
            qualificationLevel = qualificationLevel
        )
    }
}
