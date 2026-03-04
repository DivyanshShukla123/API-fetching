function getUsers() {
  fetch("https://randomuser.me/api/?results=3")
    .then((raw) => raw.json())
    .then((data) => {
      // Clear the container first if needed
      const container = document.querySelector(".users");
      container.innerHTML = "";

      data.results.forEach(function (user) {
        // Create the main card container
        const card = document.createElement("div");
        // Reduced padding/size slightly to match the "mini-card" look in the video
        card.className =
          "bg-gray-800/50 rounded-xl shadow-xl p-4 w-72 border border-gray-700";

        const innerFlex = document.createElement("div");
        innerFlex.className = "flex items-center space-x-4";

        // 1. Dynamic Avatar
        const avatar = document.createElement("img");
        avatar.className =
          "w-12 h-12 rounded-full object-cover border-2 border-blue-500";
        avatar.src = user.picture.large; // Use API image
        avatar.alt = "User avatar";

        const textContainer = document.createElement("div");

        // 2. Dynamic Name
        const name = document.createElement("h2");
        name.className = "text-sm font-bold text-gray-100";
        //name.textContent = `${user.name.first} ${user.name.last}`;
        name.textContent = user.name.first + " " + user.name.last;

        // 3. Dynamic Email
        const email = document.createElement("p");
        email.className = "text-xs text-gray-400 truncate w-40";
        email.textContent = user.email;

        // 4. Status badge
        const badge = document.createElement("span");
        badge.className =
          "inline-block mt-1 px-2 py-0.5 bg-blue-600/20 text-blue-400 text-[10px] font-bold rounded-full uppercase tracking-wider";
        badge.textContent = "Active";

        // Assemble
        textContainer.appendChild(name);
        textContainer.appendChild(email);
        textContainer.appendChild(badge);

        innerFlex.appendChild(avatar);
        innerFlex.appendChild(textContainer);

        card.appendChild(innerFlex);
        container.appendChild(card);
      });
    });
  //.catch((err) => console.error("Error fetching users:", err));
}

getUsers();

document.querySelector("#refreshBtn")
  .addEventListener("click", function () {
    getUsers();
})
