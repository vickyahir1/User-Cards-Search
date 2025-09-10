const users = [
  { 
    name: "Vicky", 
    pic: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&q=80", 
    bio: "Silent chaos in the light world ✨🌌"
  },
  { 
    name: "Aarav", 
    pic: "https://images.unsplash.com/photo-1502764613149-7f1d229e230f?w=1000&q=80", 
    bio: "Dreamer, coder, night owl 🖤💻🌙"
  },
  { 
    name: "Meera", 
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=80", 
    bio: "Artist at heart 🎨🌈✨"
  },
  { 
    name: "Ishan", 
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&q=80", 
    bio: "Lost in books 📚☕"
  },
  { 
    name: "Riya", 
    pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&q=80", 
    bio: "Smiles brighter than the sun ☀️😊"
  },
  { 
    name: "Kabir", 
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000&q=80", 
    bio: "Traveller & explorer 🌍✈️"
  },
  { 
    name: "Anaya", 
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=80", 
    bio: "Chasing stars & secrets 🌙✨"
  },
  { 
    name: "Arjun", 
    pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=1000&q=80", 
    bio: "Music, coffee, and code 🎧☕💻"
  },
  { 
    name: "Sara", 
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&q=80", 
    bio: "Finding peace in chaos 🌸🌊"
  },
  { 
    name: "Dev", 
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&q=80", 
    bio: "Code. Sleep. Repeat. 🖤💡"
  }
];

// Function to render users
function showusers(arr) {
  const container = document.querySelector(".cards");
  container.innerHTML = ""; // Clear old cards


  
  if (arr.length === 0) {
    let msg = document.createElement("p");
    msg.textContent = "❌ No User Found";
    msg.style.color = "red";
    msg.style.fontSize = "20px";
    container.appendChild(msg);
    return;
  }

  arr.forEach(function(user) {
    let card = document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    let blurry = document.createElement("div");
    blurry.style.backgroundImage = `url(${user.pic})`;
    blurry.classList.add("blurry-layout");

    let content = document.createElement("div");
    content.classList.add("content");

    let heading = document.createElement("h3");
    heading.textContent = user.name;

    let para = document.createElement("p");
    para.textContent = user.bio; // ✅ fixed bug

    content.appendChild(heading);
    content.appendChild(para);

    card.appendChild(img);
    card.appendChild(blurry);
    card.appendChild(content);

    container.appendChild(card);
  });
}

showusers(users);

// Search functionality
const inp = document.querySelector(".inp"); // make sure input has class="inp"
inp.addEventListener("input", function() {
  let searchVal = inp.value.toLowerCase();
  let newUsers = users.filter(function(user) {
    return user.name.toLowerCase().startsWith(searchVal);
    
  });
  showusers(newUsers);
});
