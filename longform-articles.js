(function() {
    if (!document.body.classList.contains("article-only")) return;

    const params = new URLSearchParams(window.location.search);
    const path = params.get("path");
    const lessonIndex = Number(params.get("lesson"));
    const articleFiles = {
        "networking:0": "articles/networking/01-what-is-a-network.html"
    };
    const file = articleFiles[path + ":" + lessonIndex];
    if (!file) return;

    const reader = document.getElementById("lessonReader");
    if (!reader) return;

    fetch(file, { cache: "no-cache" })
        .then(function(response) {
            if (!response.ok) throw new Error("Article content is not available.");
            return response.text();
        })
        .then(function(markup) {
            const parsed = new DOMParser().parseFromString(markup, "text/html");
            const article = parsed.querySelector(".topic-longform");
            if (!article) return;

            const content = document.importNode(article, true);
            const wordCount = (content.textContent.trim().match(/\S+/g) || []).length;
            const nextNavigation = reader.querySelector(".topic-next-nav");
            reader.insertBefore(content, nextNavigation || null);

            const readingTime = reader.querySelector(".lesson-meta span:last-child");
            if (readingTime) {
                readingTime.textContent = Math.ceil(wordCount / 200) + " MIN READ · " + wordCount.toLocaleString() + " WORDS";
            }
            document.title = "What is a network? | Networking Essentials | CyberShield Academy";
        })
        .catch(function(error) {
            console.error("Could not load the long-form lesson article.", error);
        });
})();

