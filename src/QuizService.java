import java.util.List;

public class QuizService {

    public boolean evaluateAnswer(Question question, String userAnswer) {
        if (question == null || userAnswer == null) {
            return false;
        }
        // Қақтығысты шешу нәтижесі: регистрді елемеу + бос орындарды тазалау
        String normalizedUser = userAnswer.trim().toLowerCase().replaceAll("\\s+", " ");
        String normalizedCorrect = question.getCorrectAnswer().trim().toLowerCase().replaceAll("\\s+", " ");
        return normalizedUser.equals(normalizedCorrect);
    }

    public boolean checkAnswer(Question question, String userAnswer) {
        return evaluateAnswer(question, userAnswer);
    }

    public int calculateScore(List<Question> questions, List<String> userAnswers) {
        int score = 0;
        if (questions == null || userAnswers == null) {
            return score;
        }
        int count = Math.min(questions.size(), userAnswers.size());
        for (int i = 0; i < count; i++) {
            if (evaluateAnswer(questions.get(i), userAnswers.get(i))) {
                score += questions.get(i).getDifficulty() * 10;
            }
        }
        return score;
    }
}
