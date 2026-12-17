package com.example

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollToNode
import com.example.data.models.ECZGradeLevel
import com.example.data.sample.ECZCurriculumData
import com.example.ui.screens.PastPaperViewerScreen
import com.example.ui.screens.PastPapersScreen
import com.example.ui.theme.ECZAITheme
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class G12PastPapersTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun g12MathPastPapersContainExpectedPapersAndQuestions() {
        val g12MathPapers = ECZCurriculumData.getPastPapersForGradeAndSubject(
            ECZGradeLevel.GRADE_12,
            "Mathematics"
        )
        assertEquals(3, g12MathPapers.size)
        assertEquals(10, ECZCurriculumData.getPastPaperById("g12_math_2023_p1")?.questions?.size)
        assertEquals(3, ECZCurriculumData.getPastPaperById("g12_math_2023_p2")?.questions?.size)
        assertEquals(3, ECZCurriculumData.getPastPaperById("g12_math_2022_p1")?.questions?.size)
    }

    @Test
    fun pastPapersScreenSupportsOfflineDownloadAndFilter() {
        var offlineIds by mutableStateOf(emptySet<String>())

        composeTestRule.setContent {
            ECZAITheme {
                PastPapersScreen(
                    selectedGrade = ECZGradeLevel.GRADE_12,
                    allPapers = ECZCurriculumData.pastPapers,
                    downloadedPaperIds = offlineIds,
                    onSelectGrade = {},
                    onOpenPaper = {},
                    onDownloadPaper = { paper -> offlineIds = offlineIds + paper.id },
                    onRemoveDownload = { id -> offlineIds = offlineIds - id }
                )
            }
        }

        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("2023 Mathematics Paper 1 (Non-Calculator)").assertIsDisplayed()

        composeTestRule.onNodeWithTag("toggle_offline_g12_math_2023_p1").performClick()
        composeTestRule.waitForIdle()
        assertTrue(offlineIds.contains("g12_math_2023_p1"))

        composeTestRule.onNodeWithTag("filter_offline_papers").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("2023 Mathematics Paper 1 (Non-Calculator)").assertIsDisplayed()
    }

    @Test
    fun pastPaperViewerTogglesMarkingSchemeMode() {
        val paper = ECZCurriculumData.getPastPaperById("g12_math_2023_p1")!!

        composeTestRule.setContent {
            ECZAITheme {
                PastPaperViewerScreen(
                    paper = paper,
                    isDownloadedOffline = false,
                    onToggleOfflineDownload = {},
                    onAskTutorQuestion = {},
                    onBack = {}
                )
            }
        }

        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithTag("mode_marking_button").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithTag("viewer_questions_list")
            .performScrollToNode(hasText("Answer: 10"))
        composeTestRule.onNodeWithText("Answer: 10").assertIsDisplayed()
    }
}
