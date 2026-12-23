(function() {
    if (!document.body.classList.contains("article-only")) return;

    const params = new URLSearchParams(window.location.search);
    const path = params.get("path");
    const lessonIndex = Number(params.get("lesson"));
    const courses = window.cyberShieldCurriculum || [];
    const course = courses.find(function(item) { return item.id === path; });
    const lesson = course && course.lessons[lessonIndex];
    const reader = document.getElementById("lessonReader");
    if (!course || !lesson || !reader) return;

    const article = document.createElement("article");
    article.className = "topic-longform";

    function addSection(title, paragraphs) {
        const section = document.createElement("section");
        const heading = document.createElement("h2");
        heading.textContent = title;
        section.appendChild(heading);
        paragraphs.filter(Boolean).forEach(function(text) {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            section.appendChild(paragraph);
        });
        article.appendChild(section);
    }

    const title = lesson.title;
    const pathTitle = course.title;
    const notes = Array.isArray(lesson.read) ? lesson.read : [lesson.read || ""];
    addSection("Start with the idea", [
        "This lesson explores " + title + " as part of " + pathTitle + ". The goal is to understand what the idea means, why people use it, and how to recognize it in a real situation. Clear definitions make later decisions easier because a team can discuss the same evidence instead of relying on guesses.",
        "Treat the topic as a tool for reasoning. First identify the system, people, or information involved. Then describe what should happen, what actually happens, and which detail would explain the difference. This habit helps beginners learn steadily and gives experienced practitioners a reliable way to check assumptions."
    ]);
    addSection("Key ideas", notes);
    addSection("Why it matters", [
        "Knowing " + title + " helps you make better choices within " + pathTitle + ". It can help explain an unfamiliar result, prevent a routine mistake, or show when a problem needs more evidence. The term itself is less important than being able to connect it to a user goal and to the behavior of the system.",
        "A useful explanation names both strengths and limits. One method may improve reliability while leaving privacy, access, or usability concerns to address separately. Before recommending a change, consider who depends on the current behavior, what could be disrupted, and how you would confirm that the change worked."
    ]);
    addSection("A useful mental model", [
        "Break the topic into inputs, decisions, and outcomes. Ask what information or action begins the process, which rule or component handles it, and what result a person can observe. Follow one example from beginning to end before adding unusual cases. This keeps the explanation concrete and reveals where a misunderstanding first appears.",
        "Separate facts from interpretations. A log entry, displayed message, or measured value is an observation. A claim about its cause is an interpretation that should be checked against another clue. Record time, context, and the steps that led to the result so someone else can repeat the reasoning."
    ]);
    addSection("Worked example", [
        lesson.example || "Use a small example from a system you understand, and trace what happens from the initial action to the visible result.",
        "As you examine the example, point to the exact detail that supports each conclusion. Change one factor at a time when it is safe to do so, then compare the expected result with the observed result. This makes the example useful beyond memorizing a single answer."
    ]);
    addSection("Practice it safely", [
        lesson.practice || "Practice in a small, controlled environment using information and systems you are authorized to use.",
        "Write down the starting state, the action you take, and the result you expect. Keep a short record of what happened, including anything that did not match your prediction. Prefer reversible steps, protect private information, and stop when an exercise would affect a person or system outside your permission."
    ]);
    addSection("Common mistakes to avoid", [
        "A common mistake is treating a familiar label as proof that you understand the behavior. Two systems can use the same word for different details, so check the context. Another mistake is jumping from one surprising result to a single cause. Several components may produce the same symptom.",
        "Avoid changing multiple settings at once, copying a command without understanding its effect, or sharing evidence that contains secrets or personal data. A result that looks successful may still have hidden costs. Ask what was measured, what was left untested, and whether the test itself changed the condition being observed."
    ]);
    addSection("A practical workflow", [
        "Begin with a clear question and a boundary: what are you trying to learn, and which resources are in scope? Gather the smallest useful amount of information. Make a prediction, perform one controlled check, and compare the result with that prediction. If the evidence is incomplete, state the uncertainty instead of filling the gap with confidence.",
        "When a change is needed, note the current state first and choose a reversible step. Confirm the effect from the user's point of view, then document the outcome and any remaining risk. If the work touches a shared or production system, follow its approval and change process and involve the responsible owner."
    ]);
    addSection("Check your understanding", [
        lesson.question ? "Question: " + lesson.question : "Question: What evidence would help you explain this topic clearly?",
        lesson.answer ? "A concise answer: " + lesson.answer : "A good answer connects the concept to an observable result and names one limitation or follow-up check."
    ]);
    addSection("Apply the learning elsewhere", [
        "Try explaining " + title + " to someone who knows the goal but not the terminology. Use a plain example, identify the evidence, and mention one case where the explanation might not apply. If you cannot do that yet, return to the smallest example and clarify one step at a time.",
        "The ideas in " + pathTitle + " build on one another. Revisit this lesson after you study a related topic and note what changed in your understanding. A short comparison can reveal shared principles, important differences, and questions that deserve further study."
    ]);
    addSection("Quick recap", [
        "Define the idea in your own words, trace one example, and check your explanation against observable evidence. Practice only within a safe and authorized scope. Record uncertainty, protect sensitive information, and verify outcomes before calling a task complete. These habits turn a short lesson into a skill you can use thoughtfully."
    ]);

    reader.insertBefore(article, reader.querySelector(".topic-next-nav") || null);
    let wordCount = (article.innerText.trim().match(/\\S+/g) || []).length;
    const extensions = [
        "When you revisit this topic, change the example rather than repeating the same answer. A different context tests whether you understand the underlying rule or only remember the first scenario. Keep the conditions visible, describe the expected behavior, and look for evidence that could disprove your initial explanation.",
        "Good notes are brief enough to use and detailed enough to repeat. Include the question, relevant conditions, the steps taken, and the observed result. Leave out credentials and unrelated personal information. A reader should be able to distinguish what you saw from what you inferred and know what remains to be checked.",
        "As your experience grows, compare more than one approach. Consider accuracy, effort, reliability, accessibility, and the impact of an error. The best choice depends on the situation and its constraints. Explain why a method fits this case, then identify the conditions that would make you reconsider it."
    ];
    let extensionIndex = 0;
    while (wordCount < 500) {
        const paragraph = document.createElement("p");
        paragraph.textContent = extensions[extensionIndex % extensions.length];
        article.appendChild(paragraph);
        wordCount = (article.innerText.trim().match(/\\S+/g) || []).length;
        extensionIndex += 1;
    }

    const readingTime = reader.querySelector(".lesson-meta span:last-child");
    if (readingTime) {
        readingTime.textContent = Math.ceil(wordCount / 200) + " MIN READ · " + wordCount.toLocaleString() + " WORDS";
    }
    document.title = lesson.title + " | " + course.title + " | CyberShield Academy";
})();