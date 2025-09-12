let form = document.querySelector("form");
let username = document.getElementById("name");
let photo = document.getElementById("photo");
let role = document.getElementById("role");
let bio = document.getElementById("bio");



const UserManager = {
    Users: [],
    Inittial: function() {
        form.addEventListener("submit", this.submitForm.bind(this));
        
    },
    submitForm: function(e) {
        e.preventDefault();
        this.AddUser();

    },
    AddUser: function() {
        this.Users.push({
            username: username.value,
            photo: photo.value,
            role: role.value,
            bio: bio.value
        })
        form.reset();
        this.renderUi();
    },


  renderUi: function(){
        document.querySelector(".users").innerHTML = "";
    this.Users.forEach(function (user) {
      const card = document.createElement("div");
      card.className =
        "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:scale-105 transition";

      // Image
      const img = document.createElement("img");
      img.className =
        "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
      img.src = user.photo;
      img.alt = "User Photo";
      card.appendChild(img);

      // Name
      const name = document.createElement("h2");
      name.className = "text-2xl font-bold mb-1 text-blue-700";
      name.textContent = user.username;
      card.appendChild(name);

      // Role
      const rol = document.createElement("p");
      rol.className = "text-purple-500 mb-2 font-medium";
      rol.textContent = user.role;
      card.appendChild(rol);

      // Description
      const desc = document.createElement("p");
      desc.className = "text-gray-700 text-center";
      desc.textContent = user.bio;
      card.appendChild(desc);

      const btn = document.createElement("button");
    btn.textContent = "Remove";   // or whatever text you want
    btn.style.color = "red";
    btn.className = "mt-3 font-semibold"; // optional Tailwind styling
    btn.addEventListener("click", function() {
        card.remove();
        

    });
    card.appendChild(btn);




      // Finally, append the card wherever needed, for example:

      document.querySelector(".users").appendChild(card);
    });
  },
        


  RemoveUser: function(name) {
   this.Users.splice(index,1)
   this.renderUi();

  },
};

UserManager.Inittial();



