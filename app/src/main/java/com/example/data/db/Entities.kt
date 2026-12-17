package com.example.data.db

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "chat_messages")
data class ChatMessageEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val isUser: Boolean,
    val text: String,
    val subject: String,
    val gradeLevel: String,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "study_notes")
data class StudyNoteEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String,
    val subject: String,
    val gradeLevel: String,
    val content: String,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "quiz_results")
data class QuizResultEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val subject: String,
    val gradeLevel: String,
    val score: Int,
    val totalMarks: Int,
    val timeSpentSeconds: Long,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "study_tasks")
data class StudyTaskEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String,
    val subject: String,
    val isCompleted: Boolean = false,
    val createdAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "downloaded_papers")
data class DownloadedPaperEntity(
    @PrimaryKey val paperId: String,
    val title: String,
    val subject: String,
    val gradeLevel: String,
    val year: Int,
    val paper: String,
    val paperCode: String,
    val fileSize: String,
    val downloadedAt: Long = System.currentTimeMillis()
)
