package com.example.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.DocumentScanner
import androidx.compose.material.icons.filled.Home
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.R
import com.example.data.models.ECZPastPaper
import com.example.ui.screens.AIScannerScreen
import com.example.ui.screens.AITutorScreen
import com.example.ui.screens.ChooseSubjectsScreen
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.MockExamScreen
import com.example.ui.screens.PastPaperViewerScreen
import com.example.ui.screens.PastPapersScreen
import com.example.ui.screens.RevisionHubScreen
import com.example.ui.screens.SubjectDetailScreen
import com.example.ui.viewmodels.ECZViewModel

private data class NavTab(
    val labelRes: Int,
    val icon: ImageVector,
    val testTag: String
)

private sealed interface SubScreen {
    data object ChooseSubjects : SubScreen
    data class SubjectDetail(val subjectName: String) : SubScreen
    data class PastPaperViewer(val paper: ECZPastPaper) : SubScreen
    data class MockExam(val subjectName: String) : SubScreen
}

@Composable
fun ECZApp(
    viewModel: ECZViewModel = viewModel()
) {
    val selectedGrade by viewModel.selectedGrade.collectAsStateWithLifecycle()
    val userChosenSubjects by viewModel.userChosenSubjects.collectAsStateWithLifecycle()
    val availableSubjects by viewModel.availableSubjects.collectAsStateWithLifecycle()
    val selectedSubjectFilter by viewModel.selectedSubjectFilter.collectAsStateWithLifecycle()
    val chatMessages by viewModel.chatMessages.collectAsStateWithLifecycle()
    val isTutorLoading by viewModel.isTutorLoading.collectAsStateWithLifecycle()
    val isScannerLoading by viewModel.isScannerLoading.collectAsStateWithLifecycle()
    val scannerResult by viewModel.scannerResult.collectAsStateWithLifecycle()
    val downloadedPaperIds by viewModel.downloadedPaperIds.collectAsStateWithLifecycle()
    val studyTasks by viewModel.studyTasks.collectAsStateWithLifecycle()
    val studyNotes by viewModel.studyNotes.collectAsStateWithLifecycle()
    val quizResults by viewModel.quizResults.collectAsStateWithLifecycle()
    val bestSixResult by viewModel.bestSixResult.collectAsStateWithLifecycle()

    var selectedTab by remember { mutableIntStateOf(0) }
    var activeSubScreen by remember { mutableStateOf<SubScreen?>(null) }

    val tabs = remember {
        listOf(
            NavTab(R.string.nav_home, Icons.Default.Home, "nav_tab_home"),
            NavTab(R.string.nav_tutor, Icons.Default.AutoAwesome, "nav_tab_tutor"),
            NavTab(R.string.nav_scan, Icons.Default.DocumentScanner, "nav_tab_scan"),
            NavTab(R.string.nav_papers, Icons.Default.Description, "nav_tab_papers"),
            NavTab(R.string.nav_revision, Icons.Default.CheckCircle, "nav_tab_revision")
        )
    }

    val currentSub = activeSubScreen
    if (currentSub != null) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.statusBars)
                .windowInsetsPadding(WindowInsets.navigationBars)
        ) {
            when (currentSub) {
                SubScreen.ChooseSubjects -> {
                    ChooseSubjectsScreen(
                        selectedGrade = selectedGrade,
                        availableSubjects = availableSubjects,
                        selectedSubjects = userChosenSubjects,
                        onSelectGrade = viewModel::selectGrade,
                        onToggleSubject = viewModel::toggleSubjectSelection,
                        onClearAll = viewModel::clearSelectedSubjects,
                        onOpenSubjectDetail = { subject ->
                            activeSubScreen = SubScreen.SubjectDetail(subject)
                        },
                        onBack = { activeSubScreen = null }
                    )
                }

                is SubScreen.SubjectDetail -> {
                    val papers = viewModel.getPastPapersForSubject(currentSub.subjectName, selectedGrade)
                    SubjectDetailScreen(
                        subjectName = currentSub.subjectName,
                        gradeLevel = selectedGrade,
                        pastPapers = papers,
                        downloadedPaperIds = downloadedPaperIds,
                        onOpenPaper = { paper ->
                            activeSubScreen = SubScreen.PastPaperViewer(paper)
                        },
                        onToggleDownloadPaper = { paper ->
                            if (downloadedPaperIds.contains(paper.id)) {
                                viewModel.removeDownloadedPaper(paper.id)
                            } else {
                                viewModel.downloadPaperOffline(paper)
                            }
                        },
                        onAskTutor = { subject ->
                            viewModel.selectSubjectFilter(subject)
                            activeSubScreen = null
                            selectedTab = 1
                        },
                        onStartMockQuiz = { subject ->
                            activeSubScreen = SubScreen.MockExam(subject)
                        },
                        onBack = { activeSubScreen = null }
                    )
                }

                is SubScreen.PastPaperViewer -> {
                    val isOffline = downloadedPaperIds.contains(currentSub.paper.id)
                    PastPaperViewerScreen(
                        paper = currentSub.paper,
                        isDownloadedOffline = isOffline,
                        onToggleOfflineDownload = {
                            if (isOffline) {
                                viewModel.removeDownloadedPaper(currentSub.paper.id)
                            } else {
                                viewModel.downloadPaperOffline(currentSub.paper)
                            }
                        },
                        onAskTutorQuestion = { question ->
                            viewModel.selectSubjectFilter(question.subject)
                            viewModel.sendTutorMessage(
                                prompt = "Explain ${question.questionNumber} (${question.topic}): ${question.questionText}",
                                subject = question.subject
                            )
                            activeSubScreen = null
                            selectedTab = 1
                        },
                        onBack = { activeSubScreen = null }
                    )
                }

                is SubScreen.MockExam -> {
                    MockExamScreen(
                        selectedGrade = selectedGrade,
                        subjectName = currentSub.subjectName,
                        onSaveQuizResult = viewModel::saveQuizResult,
                        onBack = { activeSubScreen = null }
                    )
                }
            }
        }
        return
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets.statusBars,
        bottomBar = {
            NavigationBar(
                containerColor = MaterialTheme.colorScheme.surface,
                windowInsets = WindowInsets.navigationBars
            ) {
                tabs.forEachIndexed { index, tab ->
                    NavigationBarItem(
                        selected = selectedTab == index,
                        onClick = { selectedTab = index },
                        icon = {
                            Icon(
                                imageVector = tab.icon,
                                contentDescription = stringResource(id = tab.labelRes)
                            )
                        },
                        label = {
                            Text(
                                text = stringResource(id = tab.labelRes),
                                maxLines = 1
                            )
                        },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = MaterialTheme.colorScheme.primary,
                            selectedTextColor = MaterialTheme.colorScheme.primary,
                            indicatorColor = MaterialTheme.colorScheme.primaryContainer,
                            unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
                            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant
                        ),
                        modifier = Modifier.testTag(tab.testTag)
                    )
                }
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            when (selectedTab) {
                0 -> HomeScreen(
                    selectedGrade = selectedGrade,
                    userChosenSubjects = userChosenSubjects,
                    downloadedCount = downloadedPaperIds.size,
                    onSelectGrade = viewModel::selectGrade,
                    onNavigateChooseSubjects = { activeSubScreen = SubScreen.ChooseSubjects },
                    onSubjectClick = { subject -> activeSubScreen = SubScreen.SubjectDetail(subject) },
                    onNavigateTutor = { selectedTab = 1 },
                    onNavigatePastPapers = { selectedTab = 3 },
                    onNavigateScanner = { selectedTab = 2 },
                    onNavigateMockExam = { activeSubScreen = SubScreen.MockExam("Mathematics") },
                    onNavigateRevision = { selectedTab = 4 }
                )

                1 -> AITutorScreen(
                    selectedGrade = selectedGrade,
                    selectedSubject = selectedSubjectFilter,
                    availableSubjects = availableSubjects,
                    messages = chatMessages,
                    isLoading = isTutorLoading,
                    onSelectSubject = viewModel::selectSubjectFilter,
                    onSendMessage = viewModel::sendTutorMessage,
                    onClearChat = viewModel::clearChatHistory
                )

                2 -> AIScannerScreen(
                    selectedGrade = selectedGrade,
                    selectedSubject = selectedSubjectFilter,
                    scannerResult = scannerResult,
                    isLoading = isScannerLoading,
                    onScanQuestion = viewModel::scanQuestion,
                    onClearResult = viewModel::clearScannerResult
                )

                3 -> PastPapersScreen(
                    selectedGrade = selectedGrade,
                    allPapers = com.example.data.sample.ECZCurriculumData.pastPapers,
                    downloadedPaperIds = downloadedPaperIds,
                    onSelectGrade = viewModel::selectGrade,
                    onOpenPaper = { paper -> activeSubScreen = SubScreen.PastPaperViewer(paper) },
                    onDownloadPaper = viewModel::downloadPaperOffline,
                    onRemoveDownload = viewModel::removeDownloadedPaper
                )

                else -> RevisionHubScreen(
                    selectedGrade = selectedGrade,
                    tasks = studyTasks,
                    notes = studyNotes,
                    quizResults = quizResults,
                    bestSixResult = bestSixResult,
                    onAddTask = viewModel::addTask,
                    onToggleTask = viewModel::toggleTask,
                    onDeleteTask = viewModel::deleteTask,
                    onSaveNote = viewModel::saveStudyNote,
                    onDeleteNote = viewModel::deleteNote,
                    onCalculateBestSix = viewModel::calculateBestSixPoints
                )
            }
        }
    }
}
