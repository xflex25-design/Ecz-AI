package com.example.data.api

import android.graphics.Bitmap
import android.util.Base64
import com.example.BuildConfig
import com.example.data.models.ECZGradeLevel
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.util.concurrent.TimeUnit

class GeminiClient {
    private val client = OkHttpClient.Builder()
        .connectTimeout(30, TimeUnit.SECONDS)
        .readTimeout(60, TimeUnit.SECONDS)
        .writeTimeout(30, TimeUnit.SECONDS)
        .build()

    private val apiKey: String
        get() = BuildConfig.GEMINI_API_KEY

    private fun hasValidApiKey(): Boolean {
        return apiKey.isNotBlank() && apiKey != "MY_GEMINI_API_KEY"
    }

    suspend fun askTutor(
        prompt: String,
        gradeLevel: ECZGradeLevel,
        subject: String
    ): String = withContext(Dispatchers.IO) {
        if (!hasValidApiKey()) {
            return@withContext generateCurriculumGuidance(prompt, gradeLevel, subject)
        }

        val systemInstruction = """
            You are ECZ AI, an expert Zambian Examinations Council of Zambia (ECZ) tutor.
            Active Level: ${gradeLevel.displayName} (${gradeLevel.examName}).
            Subject: $subject.
            Always structure solutions clearly following official ECZ marking scheme conventions (M1 method marks, A1 accuracy marks, B1 independent marks).
            Be concise, encouraging, and mathematically rigorous.
        """.trimIndent()

        try {
            val payload = JSONObject().apply {
                put(
                    "contents",
                    JSONArray().put(
                        JSONObject().put(
                            "parts",
                            JSONArray().put(
                                JSONObject().put("text", "$systemInstruction\n\nStudent Question: $prompt")
                            )
                        )
                    )
                )
            }

            val request = Request.Builder()
                .url("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$apiKey")
                .post(payload.toString().toRequestBody("application/json".toMediaType()))
                .build()

            client.newCall(request).execute().use { response ->
                val body = response.body?.string().orEmpty()
                if (!response.isSuccessful) {
                    return@withContext generateCurriculumGuidance(prompt, gradeLevel, subject)
                }
                extractCandidateText(body) ?: generateCurriculumGuidance(prompt, gradeLevel, subject)
            }
        } catch (_: Exception) {
            generateCurriculumGuidance(prompt, gradeLevel, subject)
        }
    }

    suspend fun analyzeScannedQuestion(
        bitmap: Bitmap?,
        questionText: String,
        gradeLevel: ECZGradeLevel,
        subject: String
    ): String = withContext(Dispatchers.IO) {
        if (!hasValidApiKey()) {
            val effectivePrompt = if (questionText.isNotBlank()) {
                questionText
            } else {
                "Solve this scanned ${gradeLevel.displayName} $subject exam question step by step."
            }
            return@withContext generateCurriculumGuidance(effectivePrompt, gradeLevel, subject)
        }

        val instruction = """
            Analyze this ${gradeLevel.displayName} ($subject) ECZ examination question.
            Provide:
            1. Topic & ECZ Paper section
            2. Step-by-step working with ECZ mark codes (M1, A1, B1)
            3. Final boxed answer.
            ${if (questionText.isNotBlank()) "Extracted text/context: $questionText" else ""}
        """.trimIndent()

        try {
            val parts = JSONArray().put(JSONObject().put("text", instruction))
            if (bitmap != null) {
                val stream = ByteArrayOutputStream()
                bitmap.compress(Bitmap.CompressFormat.JPEG, 85, stream)
                val base64 = Base64.encodeToString(stream.toByteArray(), Base64.NO_WRAP)
                parts.put(
                    JSONObject().put(
                        "inline_data",
                        JSONObject()
                            .put("mime_type", "image/jpeg")
                            .put("data", base64)
                    )
                )
            }

            val payload = JSONObject().put(
                "contents",
                JSONArray().put(JSONObject().put("parts", parts))
            )

            val request = Request.Builder()
                .url("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$apiKey")
                .post(payload.toString().toRequestBody("application/json".toMediaType()))
                .build()

            client.newCall(request).execute().use { response ->
                val body = response.body?.string().orEmpty()
                if (!response.isSuccessful) {
                    return@withContext generateCurriculumGuidance(questionText, gradeLevel, subject)
                }
                extractCandidateText(body) ?: generateCurriculumGuidance(questionText, gradeLevel, subject)
            }
        } catch (_: Exception) {
            generateCurriculumGuidance(questionText, gradeLevel, subject)
        }
    }

    private fun extractCandidateText(rawJson: String): String? {
        return try {
            val root = JSONObject(rawJson)
            val candidates = root.optJSONArray("candidates") ?: return null
            if (candidates.length() == 0) return null
            val content = candidates.getJSONObject(0).optJSONObject("content") ?: return null
            val parts = content.optJSONArray("parts") ?: return null
            if (parts.length() == 0) return null
            parts.getJSONObject(0).optString("text").takeIf { it.isNotBlank() }
        } catch (_: Exception) {
            null
        }
    }

    private fun generateCurriculumGuidance(
        prompt: String,
        gradeLevel: ECZGradeLevel,
        subject: String
    ): String {
        val lower = prompt.lowercase()
        return when {
            lower.contains("quadratic") || lower.contains("3x^2") || lower.contains("formula") -> """
                ECZ ${gradeLevel.displayName} $subject — Quadratic Equations (4024)

                For ax^2 + bx + c = 0:
                1. Method (M1): Substitute into x = [-b ± √(b^2 - 4ac)] / (2a).
                2. Discriminant (M1): Compute D = b^2 - 4ac carefully before taking the square root.
                3. Accuracy (A1 + A1): Round both roots to 2 decimal places as instructed in ECZ Paper 2.

                Configure GEMINI_API_KEY in AI Studio Secrets for live personalized Gemini tutoring on any custom problem.
            """.trimIndent()

            lower.contains("vector") || lower.contains("unit vector") || lower.contains("magnitude") -> """
                ECZ ${gradeLevel.displayName} $subject — Vectors in 2D

                1. Magnitude (M1): For vector a = (x, y), compute |a| = √(x^2 + y^2).
                2. Unit Vector (A1): Divide by the magnitude: a_hat = (1 / |a|) * (x, y).

                Tip: Leave Paper 1 answers in exact fraction/surd form unless told otherwise.
            """.trimIndent()

            lower.contains("ap") || lower.contains("arithmetic") || lower.contains("progression") -> """
                ECZ ${gradeLevel.displayName} $subject — Arithmetic Progressions

                1. nth Term (B1): T_n = a + (n - 1)d
                2. Sum of n Terms (M1): S_n = (n / 2)[2a + (n - 1)d]
                3. Common Difference (M1, A1): Form two simultaneous equations from the given terms and eliminate 'a' to solve for 'd'.
            """.trimIndent()

            else -> """
                **ECZ AI Study Guide (${gradeLevel.displayName} • $subject)**

                Here is how to approach your question under the **${gradeLevel.examName}** marking scheme:
                1. **Identify Key Terms (B1):** Underline given values, units, and required decimal accuracy.
                2. **Show Method Clearly (M1):** Write the governing ECZ formula or definition before substituting values.
                3. **Verify Final Answer (A1):** Include correct units and check reasonableness.

                _Add `GEMINI_API_KEY` in the AI Studio Secrets panel to enable live Gemini 2.5 responses for custom questions._
            """.trimIndent()
        }
    }
}
