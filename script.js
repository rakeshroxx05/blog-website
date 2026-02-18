let blogs = [
  { title: "My First Blog", content: "This is my first blog post on my new website." },
  { title: "Why I Love Web Development", content: "Web development allows me to create amazing things on the internet. It creates enthusiasm and excitement for building interactive websites." }
];

const container = document.getElementById("blogContainer");

function displayBlogs() {
  container.innerHTML = "";
  blogs.forEach((blog, index) => {
    container.innerHTML += `
      <div class="blog-card">
        <h3>${blog.title}</h3>
        <p>${blog.content.substring(0,80)}...</p>
        <button onclick="readMore(${index})">Read More</button>
        <button onclick="likeBlog()">❤️ Like</button>
      </div>
    `;
  });
}

displayBlogs();

function addBlog(e) {
  e.preventDefault();
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  blogs.push({ title, content });
  displayBlogs();

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}

function readMore(index) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalTitle").innerText = blogs[index].title;
  document.getElementById("modalContent").innerText = blogs[index].content;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function likeBlog() {
  alert("You liked this blog ❤️");
}
