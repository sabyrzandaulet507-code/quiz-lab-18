# Cybersecurity Quiz Platform (18-нұсқа)

**Студент:** Сабыр Жандаулет (П-24-64гб)  
**Тақырыбы:** Киберқауіпсіздік бойынша тестілеу платформасы — Git merging және қақтығыстарды шешу.

## Жоба құрылымы
- `src/Question.java` — сұрақ моделі (мәтін ұзындығы мен күрделілік деңгейін тексеру).
- `src/QuestionType.java` — сұрақ түрлерінің `enum` типі.
- `src/QuizService.java` — жауапты тексеру (`evaluateAnswer`), ұпай есептеу (`calculateScore`).
- `threat-model.png` — STRIDE қауіпсіздік моделінің диаграммасы.
- `web/` — толық жұмыс істейтін интерактивті веб-қосымша (`index.html`, `style.css`, `script.js`).

## Веб-сайтты іске қосу
`web/index.html` файлын браузерде ашыңыз немесе VS Code-та **Live Server** арқылы қосыңыз.
