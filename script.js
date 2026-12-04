const form = document.getElementById("storyForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const story = document.getElementById("story").value.trim();
    const message = document.getElementById("message");
    const stories = document.getElementById("stories");

    if (title === "" || story === "") {
        message.textContent = "Please enter both title and story!";
        message.style.color = "red";
        return;
    }

    const article = document.createElement("article");
    article.className = "story-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = story;

    article.appendChild(heading);
    article.appendChild(paragraph);

    stories.prepend(article);

    message.textContent = "Your travel story posted successfully!";
    message.style.color = "green";

    form.reset();
});