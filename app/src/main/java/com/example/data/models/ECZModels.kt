package com.example.data.models

enum class ECZGradeLevel(
    val displayName: String,
    val shortName: String,
    val examName: String
) {
    GRADE_7("Grade 7", "G7", "Grade 7 Composite Examination"),
    GRADE_9("Grade 9", "G9", "Junior Secondary School Leaving Exam"),
    GRADE_12("Grade 12", "G12", "School Certificate Examination"),
    GCE("GCE", "GCE", "General Certificate of Education (External)"),
    FORM_1("Form 1", "F1", "Junior Secondary Syllabus (Form 1)"),
    FORM_2("Form 2", "F2", "Junior Secondary Syllabus (Form 2)"),
    FORM_3("Form 3", "F3", "Senior Secondary Syllabus (Form 3)"),
    FORM_4("Form 4", "F4", "Senior Secondary Syllabus (Form 4)")
}

data class MarkingStep(
    val stepNumber: Int,
    val title: String,
    val working: String,
    val markCode: String
)

data class PastPaperQuestion(
    val id: String,
    val gradeLevel: ECZGradeLevel,
    val subject: String,
    val year: Int,
    val paper: String,
    val section: String,
    val questionNumber: String,
    val marks: Int,
    val topic: String,
    val questionText: String,
    val options: List<String> = emptyList(),
    val correctAnswerIndex: Int = 0,
    val markingSchemeAnswer: String,
    val stepByStepExplanation: String,
    val steps: List<MarkingStep> = emptyList()
)

data class ECZPastPaper(
    val id: String,
    val title: String,
    val subject: String,
    val gradeLevel: ECZGradeLevel,
    val year: Int,
    val paper: String,
    val paperCode: String,
    val duration: String,
    val totalMarks: Int,
    val instructions: String,
    val questions: List<PastPaperQuestion>,
    val fileSize: String = "1.8 MB"
)

data class FormulaCard(
    val id: String,
    val title: String,
    val subject: String,
    val gradeLevel: ECZGradeLevel,
    val formula: String,
    val usageNote: String
)

data class SubjectGradeInput(
    val subjectName: String,
    val gradeValue: Int
)

data class BestSixResult(
    val totalPoints: Int,
    val selectedSubjects: List<SubjectGradeInput>,
    val eligibilitySummary: String,
    val qualificationLevel: String
)

data class ChatMessage(
    val id: String,
    val isUser: Boolean,
    val text: String,
    val subject: String = "General",
    val gradeLevel: ECZGradeLevel = ECZGradeLevel.GRADE_12,
    val timestamp: Long = System.currentTimeMillis()
)
