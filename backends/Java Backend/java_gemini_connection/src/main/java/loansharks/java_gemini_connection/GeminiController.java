package loansharks.java_gemini_connection;

import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;

@RestController
@RequestMapping("/gemini")
public class GeminiController {

    private static final Logger log = LoggerFactory.getLogger(GeminiController.class);

    private static final String INSTRUCTIONS = """
            You are a kind teacher. For the following prompt, only respond if it is related to finances, banking, or money.
            If the prompt is not about those topics, respond with only: "I am not able to assist with that."

            If the prompt is about one of the acceptable topics, please respond in around 5 sentences using simple language.
            The prompt is as follows:
            """;

    private final String apiKey;
    private final String modelName;

    /** Both values come from the .env file or the environment. */
    public GeminiController(
            @Value("${GEMINI_API_KEY:}") String apiKey,
            @Value("${GEMINI_MODEL:gemini-3.5-flash-lite}") String modelName) {
        this.apiKey = apiKey;
        this.modelName = modelName;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> getGeminiReply(@RequestBody Map<String, String> request) {
        if (apiKey.isBlank()) {
            log.error("GEMINI_API_KEY is missing. Copy .env.example to .env and add your key.");
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body(Map.of("error", "GEMINI_API_KEY is missing"));
        }
        try (Client client = Client.builder().apiKey(apiKey).build()) {
            GenerateContentResponse response = client.models.generateContent(
                    modelName, INSTRUCTIONS + request.get("prompt"), null);
            return ResponseEntity.ok(Map.of("reply", response.text()));
        } catch (Exception e) {
            log.error("Gemini request failed", e);
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of("error", "Gemini request failed"));
        }
    }
}
