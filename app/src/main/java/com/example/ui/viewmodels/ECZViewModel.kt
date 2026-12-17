package com.example.ui.viewmodels

import android.app.Application
import android.content.Context
import android.graphics.Bitmap
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.db.AppDatabase
import com.example.data.db.ChatMessageEntity
import com.example.data.db.DownloadedPaperEntity
import com.example.data.db.QuizResultEntity
import com.example.data.db.StudyNoteEntity
import com.example.data.db.StudyTaskEntity
import com.example.data.models.BestSixResult
import com.example.data.models.ECZGradeLevel
import com.example.data.models.ECZPastPaper
import com.example.data.models.ECZSubjectsData
import com.example.data.models.SubjectGradeInput
import com.example.data.repository.ECZRepository
import com.example.data.sample.ECZCurriculumData
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class ECZViewModel(application: Application) : AndroidViewModel(application) {

    private val prefs = application.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    private val db = AppDatabase.getDatabase(application)
    private val repository = ECZRepository(
        chatDao = db.chatDao(),
        studyNoteDao = db.studyNoteDao(),
        quizDao = db.quizDao(),
        studyTaskDao = db.studyTaskDao(),
        downloadedPaperDao = db.downloadedPaperDao()
    )

    private val _selectedGrade = MutableStateFlow(ECZGradeLevel.GRADE_12)
    val selectedGrade: StateFlow<ECZGradeLevel> = _selectedGrade.asStateFlow()

    private val _userChosenSubjects = MutableStateFlow<Set<String>>(
        prefs.getStringSet(KEY_SELECTED_SUBJECTS, emptySet())?.toSet() ?: emptySet()
    )
    val userChosenSubjects: StateFlow<Set<String>> = _userChosenSubjects.asStateFlow()

    private val _availableSubjects = MutableStateFlow(
        ECZSubjectsData.getSubjectsForGrade(ECZGradeLevel.GRADE_12)
    )
    val availableSubjects: StateFlow<List<String>> = _availableSubjects.asStateFlow()

    private val _selectedSubjectFilter = MutableStateFlow("Mathematics")
    val selectedSubjectFilter: StateFlow<String> = _selectedSubjectFilter.asStateFlow()

    private val _isTutorLoading = MutableStateFlow(false)
    val isTutorLoading: StateFlow<Boolean> = _isTutorLoading.asStateFlow()

    private val _isScannerLoading = MutableStateFlow(false)
    val isScannerLoading: StateFlow<Boolean> = _isScannerLoading.asStateFlow()

    private val _scannerResult = MutableStateFlow<String?>(null)
    val scannerResult: StateFlow<String?> = _scannerResult.asStateFlow()

    private val _bestSixResult = MutableStateFlow<BestSixResult?>(null)
    val bestSixResult: StateFlow<BestSixResult?> = _bestSixResult.asStateFlow()

    val chatMessages: StateFlow<List<ChatMessageEntity>> = repository.allMessages
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val studyNotes: StateFlow<List<StudyNoteEntity>> = repository.allNotes
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val quizResults: StateFlow<List<QuizResultEntity>> = repository.allQuizResults
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val studyTasks: StateFlow<List<StudyTaskEntity>> = repository.allTasks
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val downloadedPapers: StateFlow<List<DownloadedPaperEntity>> = repository.downloadedPapers
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val downloadedPaperIds: StateFlow<Set<String>> = repository.downloadedPaperIds
        .map { it.toSet() }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptySet())

    fun selectGrade(grade: ECZGradeLevel) {
        _selectedGrade.value = grade
        _availableSubjects.value = ECZSubjectsData.getSubjectsForGrade(grade)
    }

    fun toggleSubjectSelection(subject: String) {
        val current = _userChosenSubjects.value.toMutableSet()
        if (current.contains(subject)) {
            current.remove(subject)
        } else {
            current.add(subject)
        }
        persistSubjects(current)
    }

    fun setSelectedSubjects(subjects: Set<String>) {
        persistSubjects(subjects)
    }

    fun clearSelectedSubjects() {
        persistSubjects(emptySet())
    }

    private fun persistSubjects(subjects: Set<String>) {
        _userChosenSubjects.value = subjects
        prefs.edit().putStringSet(KEY_SELECTED_SUBJECTS, subjects).apply()
    }

    fun selectSubjectFilter(subject: String) {
        _selectedSubjectFilter.value = subject
    }

    fun getPastPapersForGrade(grade: ECZGradeLevel = _selectedGrade.value): List<ECZPastPaper> {
        return ECZCurriculumData.pastPapers.filter { it.gradeLevel == grade }
    }

    fun getPastPapersForSubject(subject: String, grade: ECZGradeLevel = _selectedGrade.value): List<ECZPastPaper> {
        return ECZCurriculumData.getPastPapersForGradeAndSubject(grade, subject)
    }

    fun downloadPaperOffline(paper: ECZPastPaper) {
        viewModelScope.launch {
            repository.downloadPaperOffline(paper)
        }
    }

    fun removeDownloadedPaper(paperId: String) {
        viewModelScope.launch {
            repository.removeDownloadedPaper(paperId)
        }
    }

    fun sendTutorMessage(prompt: String, subject: String) {
        val trimmed = prompt.trim()
        if (trimmed.isEmpty()) return
        viewModelScope.launch {
            _isTutorLoading.value = true
            try {
                repository.sendTutorMessage(trimmed, _selectedGrade.value, subject)
            } finally {
                _isTutorLoading.value = false
            }
        }
    }

    fun clearChatHistory() {
        viewModelScope.launch {
            repository.clearChatHistory()
        }
    }

    fun scanQuestion(bitmap: Bitmap?, questionText: String, subject: String) {
        viewModelScope.launch {
            _isScannerLoading.value = true
            try {
                _scannerResult.value = repository.scanQuestion(
                    bitmap = bitmap,
                    questionText = questionText,
                    gradeLevel = _selectedGrade.value,
                    subject = subject
                )
            } finally {
                _isScannerLoading.value = false
            }
        }
    }

    fun clearScannerResult() {
        _scannerResult.value = null
    }

    fun saveStudyNote(title: String, subject: String, content: String) {
        viewModelScope.launch {
            repository.saveStudyNote(title, subject, _selectedGrade.value, content)
        }
    }

    fun deleteNote(id: Long) {
        viewModelScope.launch {
            repository.deleteNote(id)
        }
    }

    fun saveQuizResult(subject: String, score: Int, totalMarks: Int, timeSpentSeconds: Long) {
        viewModelScope.launch {
            repository.saveQuizResult(subject, _selectedGrade.value, score, totalMarks, timeSpentSeconds)
        }
    }

    fun addTask(title: String, subject: String) {
        val trimmed = title.trim()
        if (trimmed.isEmpty()) return
        viewModelScope.launch {
            repository.addTask(trimmed, subject)
        }
    }

    fun toggleTask(id: Long, isCompleted: Boolean) {
        viewModelScope.launch {
            repository.toggleTask(id, isCompleted)
        }
    }

    fun deleteTask(id: Long) {
        viewModelScope.launch {
            repository.deleteTask(id)
        }
    }

    fun calculateBestSixPoints(inputs: List<SubjectGradeInput>) {
        _bestSixResult.value = ECZCurriculumData.calculateBestSix(inputs)
    }

    companion object {
        const val PREFS_NAME = "ecz_user_prefs"
        const val KEY_SELECTED_SUBJECTS = "user_selected_subjects"
    }
}
