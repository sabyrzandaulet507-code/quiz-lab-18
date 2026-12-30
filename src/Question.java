public class Question {
    public static final int MAX_TEXT_LENGTH = 500;
    private String text;
    private String correctAnswer;
    private int difficulty; // 1 - оңай, 2 - орташа, 3 - қиын
    private QuestionType type;

    public Question(String text, String correctAnswer, int difficulty, QuestionType type) {
        setText(text);
        this.correctAnswer = correctAnswer;
        setDifficulty(difficulty);
        this.type = type != null ? type : QuestionType.SINGLE_CHOICE;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        if (text == null || text.trim().isEmpty()) {
            throw new IllegalArgumentException("Сұрақ мәтіні бос болмауы керек!");
        }
        if (text.length() > MAX_TEXT_LENGTH) {
            throw new IllegalArgumentException("Сұрақ мәтіні " + MAX_TEXT_LENGTH + " таңбадан аспауы керек!");
        }
        this.text = text.trim();
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public int getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(int difficulty) {
        if (difficulty < 1 || difficulty > 3) {
            throw new IllegalArgumentException("Күрделілік деңгейі 1 мен 3 аралығында болуы керек!");
        }
        this.difficulty = difficulty;
    }

    public QuestionType getType() {
        return type;
    }
}
