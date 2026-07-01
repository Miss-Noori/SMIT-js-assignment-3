function askSeason() {
    // HomeScreen hide karein
    document.getElementById("homeScreen").style.display = "none";
    
    // Purane cards aur particles ko saaf karein
    document.querySelectorAll('.card').forEach(function(c) {
        c.style.display = "none";
    });
    document.querySelectorAll('.particle').forEach(function(p) {
        p.remove();
    });
    

    var season = prompt("Enter season: Spring, Summer, Autumn, or Winter");

    // Condition check
    if (season === "Spring" || season === "spring" || season === "SPRING") {
      document.getElementById("Spring").style.display = "block";
        document.body.style.background = "linear-gradient(to right, #ecacdc, #a7eaa2)";
        addParticles("flower", 100); // CSS class 'flower' trigger karega
    } 
    else if (season === "Summer" || season === "summer" || season === "SUMMER") {
        document.getElementById("Summer").style.display = "block";
        document.body.style.background = "linear-gradient(to right, #f9d423, #66d9ef)";
        addParticles("sun", 100); // CSS class 'sun' trigger karega
    } 
    else if (season === "Autumn" || season === "autumn" || season === "AUTUMN") {
        document.getElementById("Autumn").style.display = "block";
        document.body.style.background = "linear-gradient(to right, #f09819, #edde5d)";
        addParticles("leaf", 100); // CSS class 'leaf' trigger karega
    } 
    else if (season === "Winter" || season === "winter" || season === "WINTER") {
        document.getElementById("Winter").style.display = "block";
        document.body.style.background = "linear-gradient(to right, #e0f7fa, #4fc3f7)";
        addParticles("snowflake", 100); // CSS class 'snowflake' trigger karega
    } 
    else {
        alert("Invalid input!");
        document.getElementById("homeScreen").style.display = "block";
    }
}

function addParticles(type, count) {
    for (var i = 0; i < count; i++) {
        var p = document.createElement("span");
        // Yahan 'type' woh class add karega jo CSS mein defin ki hai (flower, sun, etc.)
        p.className = "particle " + type; 
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(p);
    }
}