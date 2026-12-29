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

    function words(text) {
        return String(text || "").trim().split(/\s+/).filter(Boolean);
    }

    function limit(text, maximum) {
        const parts = words(text);
        if (parts.length <= maximum) return String(text || "").trim();
        return parts.slice(0, maximum).join(" ") + "…";
    }

    function addSection(title, text, maximum) {
        const section = document.createElement("section");
        const heading = document.createElement("h2");
        heading.textContent = title;
        section.appendChild(heading);
        const paragraph = document.createElement("p");
        paragraph.textContent = limit(text, maximum);
        section.appendChild(paragraph);
        article.appendChild(section);
    }

    const title = lesson.title;
    const pathTitle = course.title;
    const notes = Array.isArray(lesson.read) ? lesson.read.join(" ") : (lesson.read || "");

    addSection("Start here",
        "This lesson explores " + title + " in " + pathTitle + ". Learn the core idea, why it matters, and how to check it with evidence. A clear definition gives you a starting point; a small example shows how the idea appears when someone uses a real system.",
        48);
    addSection("Key ideas", notes, 90);
    addSection("Why it matters",
        "Use this idea to connect user goals with system behavior. Before recommending a change, identify who depends on the current behavior, what information or service is involved, and what could be affected. Consider both benefits and limits; no single tool solves every privacy, reliability, access, or usability problem.",
        48);
    addSection("Worked example",
        (lesson.example || "Use a small example from a system you understand and trace what happens from the first action to the visible result.") +
        " Trace the example from start to result. Name the detail that supports your explanation, and change only one safe factor at a time.",
        58);
    addSection("Practice safely",
        (lesson.practice || "Practice in a small, controlled environment using resources you are authorized to use.") +
        " Write a prediction, note the observed result, and keep steps reversible. Use only resources you own or have permission to use; avoid recording secrets or personal details.",
        58);
    addSection("Avoid common mistakes",
        "Do not assume a label proves behavior, or that one symptom identifies a single cause. Check context, gather another clue, and distinguish a measurement from an interpretation. Avoid changing several settings at once; otherwise you may not know which action produced the result.",
        45);
    addSection("Check understanding",
        (lesson.question ? "Question: " + lesson.question + " " : "") +
        (lesson.answer ? "Answer: " + lesson.answer : "Explain the idea in plain language and name one observation that could support your explanation."),
        40);
    addSection("Quick recap",
        "Define the idea in your own words, trace one example, and compare the result with what you expected. Practice only within an authorized scope. Protect sensitive information, write down uncertainty, and verify the outcome before calling the task complete.",
        38);

    reader.insertBefore(article, reader.querySelector(".topic-next-nav") || null);
    let wordCount = words(article.innerText).length;
    if (wordCount < 500) {
        const finalSection = document.createElement("section");
        const heading = document.createElement("h2");
        heading.textContent = "Further practice";
        finalSection.appendChild(heading);
        const paragraph = document.createElement("p");
        const extension = "When you revisit this topic, change the example to see whether you understand the rule or only remember one answer. Keep the conditions visible, state what you expect, and look for evidence that could challenge your first explanation. Good notes name the question, relevant conditions, steps, and result while leaving out credentials and unrelated personal information. A reader should be able to tell what you observed, what you inferred, and what remains uncertain. Compare approaches for accuracy, effort, reliability, accessibility, and the possible impact of an error. Explain why one approach fits this situation and what new evidence would make you reconsider it. Clear reasoning helps another learner repeat the work, spot a missed assumption, and decide what to study next. Take time to summarize the result in your own words and return to the concept after trying a different safe example. Keep the next exercise small enough to review, and ask a trusted instructor or maintainer to check your reasoning before making changes to a shared system.";
        const remaining = Math.max(0, 500 - wordCount - words(heading.textContent).length);
        paragraph.textContent = limit(extension, remaining);
        finalSection.appendChild(paragraph);
        article.appendChild(finalSection);
        wordCount = words(article.innerText).length;
    }

    const readingTime = reader.querySelector(".lesson-meta span:last-child");
    if (readingTime) {
        readingTime.textContent = Math.ceil(wordCount / 200) + " MIN READ · " + wordCount.toLocaleString() + " WORDS";
    }
    document.title = lesson.title + " | " + course.title + " | CyberShield Academy";
})();