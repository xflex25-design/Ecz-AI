package com.example

import android.app.Application
import android.content.Context
import androidx.test.core.app.ApplicationProvider
import com.example.data.models.ECZGradeLevel
import com.example.ui.viewmodels.ECZViewModel
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExampleRobolectricTest {

    @Test
    fun appNameMatchesECZAI() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        assertEquals("ECZ AI", context.getString(R.string.app_name))
    }

    @Test
    fun initialChosenSubjectsIsEmptyUntilUserSelects() {
        val app = ApplicationProvider.getApplicationContext<Application>()
        app.getSharedPreferences(ECZViewModel.PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .clear()
            .commit()

        val viewModel = ECZViewModel(app)
        assertTrue(viewModel.userChosenSubjects.value.isEmpty())
        assertEquals(ECZGradeLevel.GRADE_12, viewModel.selectedGrade.value)

        viewModel.toggleSubjectSelection("Mathematics")
        assertEquals(setOf("Mathematics"), viewModel.userChosenSubjects.value)

        viewModel.clearSelectedSubjects()
        assertTrue(viewModel.userChosenSubjects.value.isEmpty())
    }
}
