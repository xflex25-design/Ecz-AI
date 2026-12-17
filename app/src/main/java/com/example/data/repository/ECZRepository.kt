package com.example.data.repository

import android.graphics.Bitmap
import com.example.data.api.GeminiClient
import com.example.data.db.ChatDao
import com.example.data.db.ChatMessageEntity
import com.example.data.db.DownloadedPaperDao
import com.example.data.db.DownloadedPaperEntity
import com.example.data.db.QuizDao
import com.example.data.db.QuizResultEntity
import com.example.data.db.StudyNoteDao
import com.example.data.db.StudyNoteEntity
import com.example.data.db.StudyTaskDao
import com.example.data.db.StudyTaskEntity
import com.example.data.models.ECZGradeLevel
import com.example.data.models.ECZPastPaper
import kotlinx.coroutines.flow.Flow

class ECZRepository(
    private val chatDao: ChatDao,
    private val studyNoteDao: StudyNoteDao,
    private val quizDao: QuizDao,
    private val studyTaskDao: StudyTaskDao,
    private val downloadedPaperDao: DownloadedPaperDao,
    private val geminiClient: GeminiClient = GeminiClient()
) {
    val allMessages: Flow<List<ChatMessageEntity>> = chatDao.getAllMessages()
    val allNotes: Flow<List<StudyNoteEntity>> = studyNoteDao.getAllNotes()
    val allQuizResults: Flow<List<QuizResultEntity>> = quizDao.getAllResults()
    val allTasks: Flow<List<StudyTaskEntity>> = studyTaskDao.getAllTasks()
    val downloadedPapers: Flow<List<DownloadedPaperEntity>> = downloadedPaperDao.getAllDownloadedPapers()
    val downloadedPaperIds: Flow<List<String>> = downloadedPaperDao.getDownloadedPaperIds()

    suspend fun sendTutorMessage(
        prompt: String,
        gradeLevel: ECZGradeLevel,
        subject: String
    ) {
        chatDao.insertMessage(
            ChatMessageEntity(
                isUser = true,
                text = prompt,
                subject = subject,
                gradeLevel = gradeLevel.name
            )
        )
        val reply = geminiClient.askTutor(prompt, gradeLevel, subject)
        chatDao.insertMessage(
            ChatMessageEntity(
                isUser = false,
                text = reply,
                subject = subject,
                gradeLevel = gradeLevel.name
            )
        )
    }

    suspend fun clearChatHistory() {
        chatDao.clearChat()
    }

    suspend fun scanQuestion(
        bitmap: Bitmap?,
        questionText: String,
        gradeLevel: ECZGradeLevel,
        subject: String
    ): String {
        return geminiClient.analyzeScannedQuestion(bitmap, questionText, gradeLevel, subject)
    }

    suspend fun saveStudyNote(title: String, subject: String, gradeLevel: ECZGradeLevel, content: String) {
        studyNoteDao.insertNote(
            StudyNoteEntity(
                title = title,
                subject = subject,
                gradeLevel = gradeLevel.name,
                content = content
            )
        )
    }

    suspend fun deleteNote(id: Long) {
        studyNoteDao.deleteNoteById(id)
    }

    suspend fun saveQuizResult(subject: String, gradeLevel: ECZGradeLevel, score: Int, totalMarks: Int, timeSpentSeconds: Long) {
        quizDao.insertResult(
            QuizResultEntity(
                subject = subject,
                gradeLevel = gradeLevel.name,
                score = score,
                totalMarks = totalMarks,
                timeSpentSeconds = timeSpentSeconds
            )
        )
    }

    suspend fun addTask(title: String, subject: String) {
        studyTaskDao.insertTask(StudyTaskEntity(title = title, subject = subject))
    }

    suspend fun toggleTask(id: Long, isCompleted: Boolean) {
        studyTaskDao.updateTaskCompletion(id, isCompleted)
    }

    suspend fun deleteTask(id: Long) {
        studyTaskDao.deleteTask(id)
    }

    suspend fun downloadPaperOffline(paper: ECZPastPaper) {
        downloadedPaperDao.insertDownloadedPaper(
            DownloadedPaperEntity(
                paperId = paper.id,
                title = paper.title,
                subject = paper.subject,
                gradeLevel = paper.gradeLevel.name,
                year = paper.year,
                paper = paper.paper,
                paperCode = paper.paperCode,
                fileSize = paper.fileSize
            )
        )
    }

    suspend fun removeDownloadedPaper(paperId: String) {
        downloadedPaperDao.deleteDownloadedPaper(paperId)
    }
}
