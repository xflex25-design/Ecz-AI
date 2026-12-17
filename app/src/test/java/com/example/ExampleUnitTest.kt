package com.example

import com.example.data.models.ECZGradeLevel
import com.example.data.models.ECZSubjectsData
import com.example.data.models.SubjectGradeInput
import com.example.data.sample.ECZCurriculumData
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class ExampleUnitTest {

    @Test
    fun gradeSubjectCountsAreAccurate() {
        assertEquals(35, ECZSubjectsData.getSubjectsForGrade(ECZGradeLevel.GRADE_12).size)
        assertEquals(20, ECZSubjectsData.getSubjectsForGrade(ECZGradeLevel.GRADE_9).size)
        assertEquals(12, ECZSubjectsData.getSubjectsForGrade(ECZGradeLevel.GRADE_7).size)
    }

    @Test
    fun bestSixCalculationSelectsLowestSixGrades() {
        val inputs = listOf(
            SubjectGradeInput("Mathematics", 1),
            SubjectGradeInput("English", 2),
            SubjectGradeInput("Biology", 2),
            SubjectGradeInput("Chemistry (5070)", 1),
            SubjectGradeInput("Physics (5054)", 3),
            SubjectGradeInput("Civic Education", 1),
            SubjectGradeInput("History", 6)
        )
        val result = ECZCurriculumData.calculateBestSix(inputs)
        assertEquals(10, result.totalPoints)
        assertEquals(6, result.selectedSubjects.size)
        assertTrue(result.qualificationLevel.contains("Distinction"))
    }
}
