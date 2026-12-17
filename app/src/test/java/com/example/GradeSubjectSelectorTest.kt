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
import com.example.data.models.ECZSubjectsData
import com.example.ui.screens.ChooseSubjectsScreen
import com.example.ui.theme.ECZAITheme
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class GradeSubjectSelectorTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun selectingGradeUpdatesDisplayedSubjects() {
        var currentGrade by mutableStateOf(ECZGradeLevel.GRADE_12)
        var chosenSubjects by mutableStateOf(emptySet<String>())

        composeTestRule.setContent {
            ECZAITheme {
                ChooseSubjectsScreen(
                    selectedGrade = currentGrade,
                    availableSubjects = ECZSubjectsData.getSubjectsForGrade(currentGrade),
                    selectedSubjects = chosenSubjects,
                    onSelectGrade = { currentGrade = it },
                    onToggleSubject = { subject ->
                        chosenSubjects = if (chosenSubjects.contains(subject)) {
                            chosenSubjects - subject
                        } else {
                            chosenSubjects + subject
                        }
                    },
                    onClearAll = { chosenSubjects = emptySet() },
                    onOpenSubjectDetail = {},
                    onBack = {}
                )
            }
        }

        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("Additional Mathematics").assertIsDisplayed()

        composeTestRule.onNodeWithTag("grade_button_GRADE_7").performClick()
        composeTestRule.waitForIdle()

        assertEquals(ECZGradeLevel.GRADE_7, currentGrade)
        composeTestRule.onNodeWithTag("subjects_list")
            .performScrollToNode(hasText("Special Paper One"))
        composeTestRule.onNodeWithText("Special Paper One").assertIsDisplayed()
    }
}
