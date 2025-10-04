// day-68 async mastery project

// The Fetch API provides a JavaScript interface for making HTTP requests and processing the responses.

let searchBtn = document.querySelector(".search");
let usernameInp = document.querySelector(".usernameInp");
let card = document.querySelector(".card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("User not Found.");
    return raw.json();
  });
}

function getRepos(username) {
  fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then(
    (raw) => {
      if (!raw.ok) throw new Error("Failed to fetch repo...");
      return raw.json();
    }
  );
}

/* getProfileData("async").then(function (data) {
  console.log(data);
}); */

function decorateProfiledata(details) {
  console.log(details);

  let data = `<div class="flex flex-col md:flex-row gap-6">

                <!-- Avatar and Basic Info (Left/Top) -->
                <div class="flex flex-col items-center md:items-start md:w-1/4">
                    <!-- Placeholder Avatar -->
                    <img
                        src="${details.avatar_url}"
                        alt="Octocat's Avatar"
                        class="w-32 h-32 rounded-full border-4 border-accent-blue/50 object-cover shadow-xl mb-4"
                        onerror="this.onerror=null; this.src='https://placehold.co/128x128/161B22/8B949E?text=User';"
                    >
                    <h2 class="text-3xl font-bold text-white mt-1">${details.name}</h2>
                    <a href="#" class="text-xl text-accent-blue hover:underline mb-2">${details.login}</a>
                    <p class="text-text-muted text-sm">${details.created_at}</p>
                </div>

                <!-- Main Details and Stats (Right/Bottom) -->
                <div class="md:w-3/4">

                    <!-- Bio -->
                    <p class="text-lg text-text-light mb-6 leading-relaxed border-b border-text-muted/10 pb-4">
                        ${details.bio ? details.bio : "..."}
                    </p>

                    <!-- Stats Grid -->
                    <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                        <!-- Public Repos -->
                        <div class="bg-background-dark/50 p-4 rounded-lg text-center shadow-inner transition duration-200 hover:scale-[1.02]">
                            <p class="text-3xl font-extrabold text-accent-blue">${details.public_repos}</p>
                            <p class="text-text-muted text-sm mt-1">Public Repos</p>
                        </div>
                        <!-- Followers -->
                        <div class="bg-background-dark/50 p-4 rounded-lg text-center shadow-inner transition duration-200 hover:scale-[1.02]">
                            <p class="text-3xl font-extrabold text-accent-blue">${details.followers}</p>
                            <p class="text-text-muted text-sm mt-1">Followers</p>
                        </div>
                        <!-- Following -->
                        <div class="bg-background-dark/50 p-4 rounded-lg text-center shadow-inner transition duration-200 hover:scale-[1.02]">
                            <p class="text-3xl font-extrabold text-accent-blue">${details.following}</p>
                            <p class="text-text-muted text-sm mt-1">Following</p>
                        </div>
                        <!-- Gists -->
                        <div class="bg-background-dark/50 p-4 rounded-lg text-center shadow-inner transition duration-200 hover:scale-[1.02]">
                            <p class="text-3xl font-extrabold text-accent-blue">${details.public_gists}</p>
                            <p class="text-text-muted text-sm mt-1">Public Gists</p>
                        </div>
                    </div>

                    <!-- Contact/Location Info -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-6">
                        <!-- Location -->
                        <div class="flex items-center gap-3">
                            <!-- Map Pin Icon -->
                            <svg class="w-5 h-5 text-accent-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                            <span class="text-text-light">${details.location ? details.location : "..."}</span>
                        </div>
                        <!-- Blog/Website -->
                        <div class="flex items-center gap-3">
                            <!-- Link Icon -->
                            <svg class="w-5 h-5 text-accent-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                            <a href="#" class="text-accent-blue hover:underline">${details.url}</a>
                        </div>
                        <!-- Company -->
                        <div class="flex items-center gap-3">
                            <!-- Briefcase Icon -->
                            <svg class="w-5 h-5 text-accent-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                            <span class="text-text-light">${details.company ? details.company : "..."}</span>
                        </div>
                        <!-- Twitter -->
                        <div class="flex items-center gap-3">
                            <!-- Bird Icon -->
                            <svg class="w-5 h-5 text-accent-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2-1-.2-2.3-.9-3.3-2.7 1-.1 1.8-.1 2.5-.2-1.2-1.5-2-3-2-5.1 1.2.6 2.5 1 3.9 1 3.5-3.8 6.4-7.6 6.4-7.6z"/></svg>
                            <span class="text-text-light">${details.twitter_username ? details.twitter_username : "..."}</span>
                        </div>
                    </div>
                </div>

            </div>`;

  card.innerHTML = data;
}

searchBtn.addEventListener("click", function () {
  username = usernameInp.value.trim();
  if (username.length > 0) {
    getProfileData(username).then((data) => {
      decorateProfiledata(data);
    });
  } else {
    alert();
  }
});
