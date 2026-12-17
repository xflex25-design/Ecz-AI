package com.example.ui.screens

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.data.models.ECZGradeLevel
import com.example.data.sample.ECZCurriculumData
import com.example.ui.components.ECZHeader
import kotlinx.coroutines.delay

@Composable
fun MockExamScreen(
    selectedGrade: ECZGradeLevel,
    subjectName: String,
    onSaveQuizResult: (subject: String, score: Int, totalMarks: Int, timeSpentSeconds: Long) -> Unit,
    onBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    BackHandler { onBack() }

    val questions = remember {
        ECZCurriculumData.pastPapers
            .flatMap { it.questions }
            .filter { it.options.isNotEmpty() }
            .take(8)
    }

    val answers = remember { mutableStateMapOf<String, Int>() }
    var elapsedSeconds by remember { mutableIntStateOf(0) }
    var isSubmitted by remember { mutableStateOf(false) }

    LaunchedEffect(isSubmitted) {
        while (!isSubmitted) {
            delay(1000)
            elapsedSeconds += 1
        }
    }

    val correctCount = questions.count { q -> answers[q.id] == q.correctAnswerIndex }
    val percentage = if (questions.isNotEmpty()) (correctCount * 100) / questions.size else 0
    val eczGradePoint = when {
        percentage >= 85 -> "1 (Distinction)"
        percentage >= 75 -> "2 (Distinction)"
        percentage >= 65 -> "3 (Merit)"
        percentage >= 60 -> "4 (Merit)"
        percentage >= 55 -> "5 (Credit)"
        percentage >= 50 -> "6 (Credit)"
        percentage >= 40 -> "7 (Satisfactory)"
        else -> "9 (Needs Practice)"
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        ECZHeader(
            title = "Mock Exam Simulator",
            subtitle = "${selectedGrade.displayName} • $subjectName",
            selectedGrade = selectedGrade,
            onBackClick = onBack
        )

        Surface(
            color = MaterialTheme.colorScheme.surface,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Default.Timer,
                        contentDescription = "Elapsed time",
                        tint = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = String.format("%02d:%02d", elapsedSeconds / 60, elapsedSeconds % 60),
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                }
                Text(
                    text = "Answered ${answers.size}/${questions.size}",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        LazyColumn(
            modifier = Modifier.weight(1f),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (isSubmitted) {
                item {
                    Card(
                        shape = RoundedCornerShape(18.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f)),
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("mock_exam_score_card")
                    ) {
                        Column(modifier = Modifier.padding(16.dp)) {
                            Text(
                                text = "Exam Score: $correctCount / ${questions.size} ($percentage%)",
                                style = MaterialTheme.typography.titleLarge,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = "Estimated ECZ Grade: $eczGradePoint",
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Spacer(modifier = Modifier.height(10.dp))
                            OutlinedButton(
                                onClick = {
                                    answers.clear()
                                    elapsedSeconds = 0
                                    isSubmitted = false
                                },
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.heightIn(min = 48.dp)
                            ) {
                                Text("Retake Mock Exam")
                            }
                        }
                    }
                }
            }

            itemsIndexed(questions, key = { _, q -> q.id }) { index, q ->
                val chosen = answers[q.id]
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(
                            text = "Q${index + 1} • ${q.topic}",
                            style = MaterialTheme.typography.labelLarge,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = q.questionText,
                            style = MaterialTheme.typography.bodyLarge,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Spacer(modifier = Modifier.height(10.dp))

                        q.options.forEachIndexed { optIdx, option ->
                            val isChosen = chosen == optIdx
                            val isCorrect = optIdx == q.correctAnswerIndex
                            val borderColor = when {
                                !isSubmitted && isChosen -> MaterialTheme.colorScheme.primary
                                isSubmitted && isCorrect -> MaterialTheme.colorScheme.primary
                                isSubmitted && isChosen && !isCorrect -> MaterialTheme.colorScheme.error
                                else -> MaterialTheme.colorScheme.outline
                            }
                            Surface(
                                color = if (isChosen) MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.45f) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f),
                                shape = RoundedCornerShape(12.dp),
                                border = BorderStroke(1.dp, borderColor),
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 3.dp)
                                    .heightIn(min = 48.dp)
                                    .clickable(enabled = !isSubmitted) { answers[q.id] = optIdx }
                            ) {
                                Text(
                                    text = "${'A' + optIdx}. $option",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onSurface,
                                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp)
                                )
                            }
                        }
                    }
                }
            }

            if (!isSubmitted) {
                item {
                    Button(
                        onClick = {
                            isSubmitted = true
                            onSaveQuizResult(
                                subjectName,
                                correctCount,
                                questions.size,
                                elapsedSeconds.toLong()
                            )
                        },
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .heightIn(min = 50.dp)
                            .testTag("submit_mock_exam_button")
                    ) {
                        Text("Submit Mock Exam")
                    }
                }
            }
        }
    }
}
