/* CineWave frontend demo: catalog, booking state, and local browser persistence. */
(() => {
  "use strict";

  const KEYS = {
    bookings: "cinewave.bookings",
    city: "cinewave.city",
    selection: "cinewave.selection",
    user: "cinewave.demoUser",
    newsletter: "cinewave.newsletter"
  };

  const movies = [
    { id: "the-last-postcard", title: "The Last Postcard", genre: "Drama", duration: 116, language: "Hindi", rating: 8.2, votes: "8.9k", status: "now", release: "Now showing", releaseDate: "21 Nov 2026", popularity: 91, price: 300, director: "Arjun Rao", cast: ["Rhea Kapoor", "Kabir Anand", "Anjali Desai"], description: "A postcard arrives twenty years late, sending two estranged siblings on an unexpected road trip across the coast. Along the way, old memories surface and a new chapter begins.", banner: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85" },
    { id: "midnight-in-mumbai", title: "Midnight in Mumbai", genre: "Thriller", duration: 132, language: "Hindi", rating: 7.9, votes: "6.1k", status: "now", release: "Now showing", releaseDate: "28 Nov 2026", popularity: 87, price: 320, director: "Dev Malhotra", cast: ["Vikram Sethi", "Tara Nair", "Samir Khan"], description: "One monsoon night. Three strangers. A city that never tells the whole truth. A missing briefcase pulls a late-night cab driver into a mystery that changes with every turn.", banner: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=85" },
    { id: "wild-blue", title: "Wild Blue", genre: "Adventure", duration: 124, language: "English", rating: 8.5, votes: "10.2k", status: "now", release: "Now showing", releaseDate: "25 Nov 2026", popularity: 94, price: 340, director: "Elena Brooks", cast: ["Leo Hart", "Maya Chen", "Oscar Bell"], description: "A daring oceanographer and her crew follow a map beneath the waves to a place that should not exist. An exhilarating big-screen adventure about courage, curiosity, and protecting the unknown.", banner: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85" },
    { id: "paper-moons", title: "Paper Moons", genre: "Romance", duration: 108, language: "Tamil", rating: 7.6, votes: "4.7k", status: "now", release: "Now showing", releaseDate: "20 Nov 2026", popularity: 80, price: 280, director: "Kavya Iyer", cast: ["Nila Varma", "Aditya Bose", "Rekha Pillai"], description: "Two night-shift neighbours leave each other tiny illustrated notes, never meeting until a citywide blackout brings their parallel lives into the same room.", banner: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85" },
    { id: "little-big-world", title: "Little Big World", genre: "Animation", duration: 96, language: "English", rating: 8.4, votes: "7.3k", status: "coming", release: "Coming 18 Dec", releaseDate: "18 Dec 2026", popularity: 83, price: 260, director: "Theo Martin", cast: ["Luna Park", "Milo Green", "Sofia King"], description: "A curious little cloud has one enormous dream: to see the world below. A heartfelt animated adventure for the young, the young at heart, and everyone in between.", banner: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85" },
    { id: "red-horizon", title: "Red Horizon", genre: "Action", duration: 137, language: "Telugu", rating: 8.0, votes: "9.1k", status: "coming", release: "Coming 24 Dec", releaseDate: "24 Dec 2026", popularity: 89, price: 320, director: "S. Prakash", cast: ["Kiran Dev", "Meera Rao", "Vishal Reddy"], description: "A rescue pilot races a gathering storm to reach a remote research station, where the discovery of a lifetime is running out of time.", banner: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85" }
  ];

  const internationalMovieData = [
    { id: "avengers-endgame", title: "Avengers: Endgame", genre: "Action", duration: 181, language: "English", rating: 8.4, votes: "1.3M", status: "now", release: "Now showing", releaseDate: "26 Apr 2019", popularity: 100, price: 360, director: "Anthony Russo & Joe Russo", cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo"], origin: "Hollywood", description: "The remaining Avengers unite for one final mission to reverse the devastation caused by Thanos.", banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1800&q=85" },
    { id: "avatar-way-of-water", title: "Avatar: The Way of Water", genre: "Sci-Fi", duration: 192, language: "English", rating: 7.5, votes: "500k", status: "now", release: "Now showing", releaseDate: "16 Dec 2022", popularity: 96, price: 380, director: "James Cameron", cast: ["Sam Worthington", "Zoe Saldaña", "Sigourney Weaver"], origin: "Hollywood", description: "Jake Sully and his family seek safety and discover the ocean traditions of Pandora's reef people.", banner: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85" },
    { id: "interstellar", title: "Interstellar", genre: "Sci-Fi", duration: 169, language: "English", rating: 8.7, votes: "2.2M", status: "now", release: "Now showing", releaseDate: "7 Nov 2014", popularity: 98, price: 360, director: "Christopher Nolan", cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"], origin: "Hollywood", description: "A team of explorers travels beyond this galaxy to search for a future home for humanity.", banner: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1800&q=85" },
    { id: "inception", title: "Inception", genre: "Sci-Fi", duration: 148, language: "English", rating: 8.8, votes: "2.6M", status: "now", release: "Now showing", releaseDate: "16 Jul 2010", popularity: 97, price: 340, director: "Christopher Nolan", cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"], origin: "Hollywood", description: "A skilled extractor is offered a chance to clear his name by planting an idea inside a target's mind.", banner: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=85" },
    { id: "spider-man-no-way-home", title: "Spider-Man: No Way Home", genre: "Action", duration: 148, language: "English", rating: 8.2, votes: "900k", status: "now", release: "Now showing", releaseDate: "17 Dec 2021", popularity: 95, price: 340, director: "Jon Watts", cast: ["Tom Holland", "Zendaya", "Benedict Cumberbatch"], origin: "Hollywood", description: "Peter Parker asks for help to protect his identity, but the spell unleashes threats from across the multiverse.", banner: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85" }
  ];
  movies.push(...internationalMovieData);

  const indianMovieData = [
    ["rrr", "RRR", "Action", 187, "Telugu", 8.0, "S. S. Rajamouli", "25 Mar 2022", "N. T. Rama Rao Jr.|Ram Charan|Alia Bhatt"],
    ["kgf-chapter-2", "KGF: Chapter 2", "Action", 168, "Kannada", 8.2, "Prashanth Neel", "14 Apr 2022", "Yash|Sanjay Dutt|Srinidhi Shetty"],
    ["jawan", "Jawan", "Action", 169, "Hindi", 7.0, "Atlee", "7 Sep 2023", "Shah Rukh Khan|Nayanthara|Vijay Sethupathi"],
    ["pathaan", "Pathaan", "Action", 146, "Hindi", 5.9, "Siddharth Anand", "25 Jan 2023", "Shah Rukh Khan|Deepika Padukone|John Abraham"],
    ["vikram", "Vikram", "Action", 175, "Tamil", 8.3, "Lokesh Kanagaraj", "3 Jun 2022", "Kamal Haasan|Vijay Sethupathi|Fahadh Faasil"],
    ["salaar", "Salaar: Part 1 – Ceasefire", "Action", 175, "Telugu", 6.5, "Prashanth Neel", "22 Dec 2023", "Prabhas|Prithviraj Sukumaran|Shruti Haasan"],
    ["pushpa-2", "Pushpa 2: The Rule", "Action", 200, "Telugu", 6.2, "Sukumar", "5 Dec 2024", "Allu Arjun|Rashmika Mandanna|Fahadh Faasil"],
    ["leo", "Leo", "Action", 164, "Tamil", 7.2, "Lokesh Kanagaraj", "19 Oct 2023", "Vijay|Trisha|Sanjay Dutt"],
    ["singham-returns", "Singham Returns", "Action", 142, "Hindi", 5.7, "Rohit Shetty", "15 Aug 2014", "Ajay Devgn|Kareena Kapoor|Amole Gupte"],
    ["baahubali-the-beginning", "Baahubali: The Beginning", "Adventure", 159, "Telugu", 8.0, "S. S. Rajamouli", "10 Jul 2015", "Prabhas|Rana Daggubati|Anushka Shetty"],
    ["baahubali-2-the-conclusion", "Baahubali 2: The Conclusion", "Action", 167, "Telugu", 8.2, "S. S. Rajamouli", "28 Apr 2017", "Prabhas|Rana Daggubati|Anushka Shetty"],
    ["ponniyin-selvan-1", "Ponniyin Selvan: I", "Adventure", 167, "Tamil", 7.6, "Mani Ratnam", "30 Sep 2022", "Vikram|Aishwarya Rai Bachchan|Karthi"],
    ["777-charlie", "777 Charlie", "Adventure", 164, "Kannada", 8.7, "Kiranraj K", "10 Jun 2022", "Rakshit Shetty|Charlie|Sangeetha Sringeri"],
    ["magadheera", "Magadheera", "Adventure", 147, "Telugu", 7.7, "S. S. Rajamouli", "31 Jul 2009", "Ram Charan|Kajal Aggarwal|Dev Gill"],
    ["eega", "Eega", "Adventure", 134, "Telugu", 7.7, "S. S. Rajamouli", "6 Jul 2012", "Sudeep|Nani|Samantha Ruth Prabhu"],
    ["kantara", "Kantara", "Adventure", 148, "Kannada", 8.2, "Rishab Shetty", "30 Sep 2022", "Rishab Shetty|Kishore|Sapthami Gowda"],
    ["delhi-safari", "Delhi Safari", "Animation", 96, "Hindi", 5.6, "Nikkhil Advani", "19 Oct 2012", "Akshaye Khanna|Govinda|Suniel Shetty"],
    ["arjun-warrior-prince", "Arjun: The Warrior Prince", "Animation", 96, "Hindi", 6.8, "Arnab Chaudhuri", "25 May 2012", "Yudhveer Bakoliya|Anjan Srivastav|Sachin Khedekar"],
    ["return-of-hanuman", "Return of Hanuman", "Animation", 95, "Hindi", 6.6, "Anurag Kashyap", "28 Dec 2007", "Denzil Smith|Mukesh Khanna|Viraj Adhav"],
    ["chhota-bheem-kirmada", "Chhota Bheem: The Rise of Kirmada", "Animation", 100, "Hindi", 5.3, "Rajiv Chilaka", "3 May 2012", "Parul Bhandari|Rupa Bhimani|Rajesh Kawa"],
    ["mahavatar-narsimha", "Mahavatar Narsimha", "Animation", 131, "Hindi", 8.5, "Ashwin Kumar", "25 Jul 2025", "Aditya Raj Sharma|Haripriya Matta|Priyanka Bhandari"],
    ["dangal", "Dangal", "Drama", 161, "Hindi", 8.3, "Nitesh Tiwari", "23 Dec 2016", "Aamir Khan|Sakshi Tanwar|Fatima Sana Shaikh"],
    ["3-idiots", "3 Idiots", "Comedy", 170, "Hindi", 8.4, "Rajkumar Hirani", "25 Dec 2009", "Aamir Khan|R. Madhavan|Sharman Joshi"],
    ["taare-zameen-par", "Taare Zameen Par", "Drama", 165, "Hindi", 8.3, "Aamir Khan", "21 Dec 2007", "Darsheel Safary|Aamir Khan|Tisca Chopra"],
    ["swades", "Swades", "Drama", 210, "Hindi", 8.2, "Ashutosh Gowariker", "17 Dec 2004", "Shah Rukh Khan|Gayatri Joshi|Kishori Ballal"],
    ["the-lunchbox", "The Lunchbox", "Drama", 104, "Hindi", 7.8, "Ritesh Batra", "20 Sep 2013", "Irrfan Khan|Nimrat Kaur|Nawazuddin Siddiqui"],
    ["piku", "Piku", "Drama", 123, "Hindi", 7.6, "Shoojit Sircar", "8 May 2015", "Deepika Padukone|Amitabh Bachchan|Irrfan Khan"],
    ["sairat", "Sairat", "Drama", 174, "Marathi", 8.2, "Nagraj Manjule", "29 Apr 2016", "Rinku Rajguru|Akash Thosar|Arbaz Shaikh"],
    ["super-deluxe", "Super Deluxe", "Drama", 176, "Tamil", 8.2, "Thiagarajan Kumararaja", "29 Mar 2019", "Vijay Sethupathi|Fahadh Faasil|Samantha Ruth Prabhu"],
    ["ddlj", "Dilwale Dulhania Le Jayenge", "Romance", 189, "Hindi", 8.0, "Aditya Chopra", "20 Oct 1995", "Shah Rukh Khan|Kajol|Amrish Puri"],
    ["jab-we-met", "Jab We Met", "Romance", 138, "Hindi", 7.9, "Imtiaz Ali", "26 Oct 2007", "Shahid Kapoor|Kareena Kapoor|Tarun Arora"],
    ["veer-zaara", "Veer-Zaara", "Romance", 192, "Hindi", 7.8, "Yash Chopra", "12 Nov 2004", "Shah Rukh Khan|Preity Zinta|Rani Mukerji"],
    ["premam", "Premam", "Romance", 156, "Malayalam", 8.3, "Alphonse Puthren", "29 May 2015", "Nivin Pauly|Sai Pallavi|Madonna Sebastian"],
    ["sita-ramam", "Sita Ramam", "Romance", 163, "Telugu", 8.5, "Hanu Raghavapudi", "5 Aug 2022", "Dulquer Salmaan|Mrunal Thakur|Rashmika Mandanna"],
    ["aashiqui-2", "Aashiqui 2", "Romance", 132, "Hindi", 7.0, "Mohit Suri", "26 Apr 2013", "Aditya Roy Kapur|Shraddha Kapoor|Shaad Randhawa"],
    ["koi-mil-gaya", "Koi... Mil Gaya", "Sci-Fi", 171, "Hindi", 7.1, "Rakesh Roshan", "8 Aug 2003", "Hrithik Roshan|Preity Zinta|Rekha"],
    ["enthiran", "Enthiran", "Sci-Fi", 155, "Tamil", 7.1, "S. Shankar", "1 Oct 2010", "Rajinikanth|Aishwarya Rai Bachchan|Danny Denzongpa"],
    ["2-point-0", "2.0", "Sci-Fi", 148, "Tamil", 6.1, "S. Shankar", "29 Nov 2018", "Rajinikanth|Akshay Kumar|Amy Jackson"],
    ["ra-one", "Ra.One", "Sci-Fi", 156, "Hindi", 4.7, "Anubhav Sinha", "26 Oct 2011", "Shah Rukh Khan|Kareena Kapoor|Arjun Rampal"],
    ["mr-india", "Mr. India", "Sci-Fi", 179, "Hindi", 7.7, "Shekhar Kapur", "25 May 1987", "Anil Kapoor|Sridevi|Amrish Puri"],
    ["kalki-2898-ad", "Kalki 2898 AD", "Sci-Fi", 181, "Telugu", 7.0, "Nag Ashwin", "27 Jun 2024", "Prabhas|Deepika Padukone|Amitabh Bachchan"],
    ["drishyam", "Drishyam", "Thriller", 160, "Malayalam", 8.3, "Jeethu Joseph", "19 Dec 2013", "Mohanlal|Meena|Ansiba Hassan"],
    ["andhadhun", "Andhadhun", "Thriller", 139, "Hindi", 8.2, "Sriram Raghavan", "5 Oct 2018", "Ayushmann Khurrana|Tabu|Radhika Apte"],
    ["kahaani", "Kahaani", "Thriller", 122, "Hindi", 8.1, "Sujoy Ghosh", "9 Mar 2012", "Vidya Balan|Parambrata Chatterjee|Nawazuddin Siddiqui"],
    ["talaash", "Talaash", "Thriller", 140, "Hindi", 7.2, "Reema Kagti", "30 Nov 2012", "Aamir Khan|Kareena Kapoor|Rani Mukerji"],
    ["ratsasan", "Ratsasan", "Thriller", 170, "Tamil", 8.3, "Ram Kumar", "5 Oct 2018", "Vishnu Vishal|Amala Paul|Radha Ravi"],
    ["vikram-vedha", "Vikram Vedha", "Thriller", 147, "Hindi", 7.1, "Pushkar–Gayathri", "30 Sep 2022", "Hrithik Roshan|Saif Ali Khan|Radhika Apte"],
    ["u-turn", "U Turn", "Thriller", 129, "Kannada", 7.5, "Pawan Kumar", "20 May 2016", "Shraddha Srinath|Roger Narayan|Dileep Raj"],
    ["maharaja", "Maharaja", "Thriller", 141, "Tamil", 8.4, "Nithilan Saminathan", "14 Jun 2024", "Vijay Sethupathi|Anurag Kashyap|Mamta Mohandas"]
  ];

  const bannerPool = movies.slice(0, 8);
  movies.push(...indianMovieData.map(([id, title, genre, duration, language, rating, director, releaseDate, cast], index) => ({
    id,
    title,
    genre,
    duration,
    language,
    rating,
    votes: `${(2.1 + (index % 15) * 0.7).toFixed(1)}k`,
    status: "now",
    release: "Now showing",
    releaseDate,
    popularity: 70 + ((indianMovieData.length - index) % 31),
    price: 280 + (index % 5) * 20,
    director,
    cast: cast.split("|"),
    origin: "Indian cinema",
    description: `${title} is an Indian ${genre.toLowerCase()} feature directed by ${director}, presented here as a CineWave frontend demo listing.`,
    banner: bannerPool[index % bannerPool.length].banner
  })));

  movies.forEach((movie) => {
    movie.poster = `assets/movie-posters/${movie.id}.svg`;
    movie.posterDescription = `${movie.title} original CineWave artwork; not an official poster`;
  });


  const cities = ["Mumbai", "Bengaluru", "Delhi", "Hyderabad", "Chennai", "Pune"];
  const showTimes = ["10:30 AM", "1:15 PM", "4:45 PM", "7:30 PM", "10:15 PM"];
  const readJSON = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.error(`CineWave could not read local data (${key}).`, error);
      return fallback;
    }
  };
  const writeJSON = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`CineWave could not save local data (${key}).`, error);
      showToast("Your browser couldn't save this change. Check local storage settings.", "danger");
      return false;
    }
  };
  const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const isValidBooking = (booking) => isRecord(booking)
    && ["id", "movieId", "movieTitle", "cinema", "date", "time", "status", "createdAt"].every((key) => typeof booking[key] === "string")
    && Array.isArray(booking.seats)
    && booking.seats.length > 0
    && booking.seats.every((seat) => typeof seat === "string")
    && booking.count === booking.seats.length
    && Number.isFinite(booking.total);
  const isValidSelection = (selection) => selection === null || (isRecord(selection)
    && typeof selection.movieId === "string"
    && typeof selection.cinema === "string"
    && typeof selection.date === "string"
    && typeof selection.time === "string"
    && Array.isArray(selection.seats)
    && selection.seats.every((seat) => typeof seat === "string")
    && typeof selection.coupon === "string");
  const isValidUser = (user) => user === null || (isRecord(user)
    && typeof user.name === "string"
    && typeof user.email === "string"
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email));
  const isValidBackupData = (data) => isRecord(data)
    && Object.keys(data).sort().join(",") === "bookings,demoUser,newsletter,selection"
    && Array.isArray(data.bookings)
    && data.bookings.every(isValidBooking)
    && isValidUser(data.demoUser)
    && isValidSelection(data.selection)
    && Array.isArray(data.newsletter)
    && data.newsletter.every((email) => typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  function readBackupValue(key, fallback, validator, label) {
    const raw = localStorage.getItem(key);
    let value = fallback;
    if (raw !== null) {
      try {
        value = JSON.parse(raw);
      } catch (error) {
        throw new Error(`${label} in browser storage is not valid JSON.`);
      }
    }
    if (!validator(value)) throw new Error(`${label} in browser storage has an unexpected format.`);
    return value;
  }
  function getBackupData() {
    const data = {
      bookings: readBackupValue(KEYS.bookings, [], (value) => Array.isArray(value) && value.every(isValidBooking), "Booking history"),
      demoUser: readBackupValue(KEYS.user, null, isValidUser, "Demo profile"),
      selection: readBackupValue(KEYS.selection, null, isValidSelection, "Current selection"),
      newsletter: readBackupValue(KEYS.newsletter, [], (value) => Array.isArray(value) && value.every((email) => typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)), "Newsletter subscriptions")
    };
    if (!isValidBackupData(data)) throw new Error("Browser data could not be validated.");
    return data;
  }
  function validateBackup(backup) {
    if (!isRecord(backup) || backup.format !== "cinewave-data-backup" || backup.version !== 1 || !isValidBackupData(backup.data)) {
      throw new Error("This file is not a supported CineWave JSON backup.");
    }
    return backup.data;
  }
  function restoreBackupData(data) {
    const updates = [
      [KEYS.bookings, data.bookings],
      [KEYS.user, data.demoUser],
      [KEYS.selection, data.selection],
      [KEYS.newsletter, data.newsletter]
    ];
    const previous = updates.map(([key]) => localStorage.getItem(key));
    try {
      updates.forEach(([key, value]) => localStorage.setItem(key, JSON.stringify(value)));
    } catch (error) {
      let rollbackError = null;
      updates.forEach(([key], index) => {
        try {
          if (previous[index] === null) localStorage.removeItem(key);
          else localStorage.setItem(key, previous[index]);
        } catch (restoreError) {
          rollbackError = rollbackError || restoreError;
        }
      });
      if (rollbackError) console.error("CineWave could not fully roll back a failed data restore.", rollbackError);
      throw new Error("The browser could not save the imported backup.");
    }
  }
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const getMovie = (id) => movies.find((movie) => movie.id === id);
  const getSelection = () => readJSON(KEYS.selection, null);
  const money = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container || !window.bootstrap) return;
    const toast = document.createElement("div");
    toast.className = `toast text-bg-${type} border-0`;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<div class="d-flex"><div class="toast-body">${escapeHTML(message)}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(toast);
    const instance = new bootstrap.Toast(toast, { delay: 3200 });
    toast.addEventListener("hidden.bs.toast", () => toast.remove(), { once: true });
    instance.show();
  }

  function setMovieSelection(movie) {
    const current = getSelection() || {};
    writeJSON(KEYS.selection, {
      movieId: movie.id,
      cinema: current.cinema || `${readJSON(KEYS.city, "Mumbai")} Central Screens`,
      date: current.movieId === movie.id ? current.date : "",
      time: current.movieId === movie.id ? current.time : "",
      seats: current.movieId === movie.id ? current.seats || [] : [],
      coupon: ""
    });
  }

  function renderMovieCard(movie, compact = false) {
    const badge = movie.status === "coming" ? "Coming soon" : "Now showing";
    const meta = `<span>${escapeHTML(movie.genre)}</span><span>${movie.duration} min</span><span>${escapeHTML(movie.language)}</span>`;
    return `<article class="movie-card">
      <a class="movie-poster-wrap d-block" href="movie-details.html?id=${encodeURIComponent(movie.id)}" data-movie-link="${escapeHTML(movie.id)}" aria-label="View ${escapeHTML(movie.title)} details">
        <img class="movie-poster" src="${escapeHTML(movie.poster)}" alt="${escapeHTML(movie.posterDescription)}" loading="lazy">
        <span class="movie-badge ${movie.status === "coming" ? "coming" : ""}">${badge}</span>
        ${movie.origin ? `<span class="movie-badge origin">${escapeHTML(movie.origin)}</span>` : ""}
        <span class="movie-rating"><i class="bi bi-star-fill"></i> ${movie.rating.toFixed(1)}</span>
      </a>
      <div class="movie-card-body"><h3 class="movie-card-title">${escapeHTML(movie.title)}</h3><div class="movie-card-meta">${meta}</div>
        <div class="movie-card-actions"><a class="btn btn-outline-light" href="movie-details.html?id=${encodeURIComponent(movie.id)}" data-movie-link="${escapeHTML(movie.id)}">Details</a>
        ${movie.status === "coming" ? `<a class="btn btn-accent" href="movie-details.html?id=${encodeURIComponent(movie.id)}" data-movie-link="${escapeHTML(movie.id)}">Explore</a>` : `<a class="btn btn-accent" href="movie-details.html?id=${encodeURIComponent(movie.id)}" data-movie-link="${escapeHTML(movie.id)}">Book <i class="bi bi-arrow-up-right"></i></a>`}</div>
      </div>
    </article>`;
  }

  function renderHome() {
    const indianMovies = movies.filter((movie) => movie.origin === "Indian cinema");
    const featuredIndian = (id) => indianMovies.find((movie) => movie.id === id);
    const genreIcons = {
      Action: "bi-lightning-charge",
      Adventure: "bi-compass",
      Animation: "bi-stars",
      Comedy: "bi-emoji-laughing",
      Drama: "bi-camera-reels",
      Romance: "bi-heart",
      "Sci-Fi": "bi-moon-stars",
      Thriller: "bi-eye"
    };
    const genreGrid = document.getElementById("home-genres");
    if (genreGrid) {
      const genres = [...new Set(movies.map((movie) => movie.genre))].sort((a, b) => a.localeCompare(b));
      genreGrid.innerHTML = genres.map((genre) => {
        const count = movies.filter((movie) => movie.genre === genre).length;
        const icon = genreIcons[genre] || "bi-film";
        return `<a class="genre-card" href="movies.html?genre=${encodeURIComponent(genre)}" aria-label="Browse ${count} ${escapeHTML(genre)} movies">
          <span class="genre-icon" aria-hidden="true"><i class="bi ${icon}"></i></span>
          <span class="genre-copy"><strong>${escapeHTML(genre)}</strong><small>${count} ${count === 1 ? "movie" : "movies"}</small></span>
          <i class="bi bi-arrow-up-right genre-arrow" aria-hidden="true"></i>
        </a>`;
      }).join("");
    }
    const targets = [
      ["home-now-showing", [...movies.filter((movie) => movie.status === "now" && movie.origin !== "Indian cinema").slice(0, 2), ...indianMovies.slice(0, 2)]],
      ["home-coming-soon", movies.filter((movie) => movie.status === "coming")],
      ["home-trending", [...movies.filter((movie) => movie.origin !== "Indian cinema").sort((a, b) => b.popularity - a.popularity).slice(0, 2), ...indianMovies.sort((a, b) => b.popularity - a.popularity).slice(0, 2)]]
    ];
    targets.forEach(([id, entries]) => {
      const element = document.getElementById(id);
      if (element) element.innerHTML = entries.map((movie) => `<div class="col-6 col-lg-3">${renderMovieCard(movie, true)}</div>`).join("");
    });
    const slides = document.getElementById("featured-slides");
    const indicators = document.getElementById("featured-indicators");
    if (slides && indicators) {
      const featured = [featuredIndian("rrr"), movies[0], featuredIndian("sita-ramam")];
      slides.innerHTML = featured.map((movie, index) => `<article class="carousel-item ${index === 0 ? "active" : ""}"><div class="featured-slide"><img class="featured-backdrop" src="${escapeHTML(movie.banner)}" alt="" aria-hidden="true"><div class="featured-copy"><p class="eyebrow">${movie.status === "coming" ? escapeHTML(movie.release) : "CineWave recommends"}</p><h3>${escapeHTML(movie.title)}</h3><div class="featured-meta"><span><i class="bi bi-star-fill"></i> ${movie.rating.toFixed(1)}</span><span>${escapeHTML(movie.genre)}</span><span>${movie.duration} min</span></div><p>${escapeHTML(movie.description)}</p><a class="btn btn-accent" href="movie-details.html?id=${encodeURIComponent(movie.id)}" data-movie-link="${escapeHTML(movie.id)}">${movie.status === "coming" ? "Discover the film" : "Find your seats"} <i class="bi bi-arrow-up-right ms-1"></i></a></div><img class="featured-poster" src="${escapeHTML(movie.poster)}" alt="${escapeHTML(movie.posterDescription)}" loading="lazy"></div></article>`).join("");
      indicators.innerHTML = featured.map((movie, index) => `<button type="button" data-bs-target="#featured-carousel" data-bs-slide-to="${index}" class="${index === 0 ? "active" : ""}" ${index === 0 ? 'aria-current="true"' : ""} aria-label="Slide ${index + 1}: ${escapeHTML(movie.title)}"></button>`).join("");
    }
  }

  function setupMoviesPage() {
    const results = document.getElementById("movie-results");
    if (!results) return;
    const indianMovieCount = movies.filter((movie) => movie.origin === "Indian cinema").length;
    const genres = [...new Set(movies.map((movie) => movie.genre))].sort();
    const languages = [...new Set(movies.map((movie) => movie.language))].sort();
    document.getElementById("genre-filter").innerHTML += genres.map((genre) => `<option value="${escapeHTML(genre)}">${escapeHTML(genre)}</option>`).join("");
    document.getElementById("language-filter").innerHTML += languages.map((language) => `<option value="${escapeHTML(language)}">${escapeHTML(language)}</option>`).join("");

    const params = new URLSearchParams(location.search);
    const requestedGenre = params.get("genre");
    if (genres.includes(requestedGenre)) document.getElementById("genre-filter").value = requestedGenre;
    let activeStatus = ["now", "coming"].includes(params.get("status")) ? params.get("status") : "all";
    document.querySelectorAll("[data-status-filter]").forEach((tab) => tab.classList.toggle("active", tab.dataset.statusFilter === activeStatus));
    const searchInput = document.getElementById("movie-search");
    if (params.get("q")) searchInput.value = params.get("q");
    document.querySelectorAll("[data-nav-search] input").forEach((input) => { input.value = params.get("q") || ""; });

    function render() {
      let filtered = [...movies];
      const query = searchInput.value.trim().toLowerCase();
      const genre = document.getElementById("genre-filter").value;
      const language = document.getElementById("language-filter").value;
      const rating = Number(document.getElementById("rating-filter").value || 0);
      const sort = document.getElementById("sort-filter").value;
      if (query) filtered = filtered.filter((movie) => `${movie.title} ${movie.genre} ${movie.language}`.toLowerCase().includes(query));
      if (genre) filtered = filtered.filter((movie) => movie.genre === genre);
      if (language) filtered = filtered.filter((movie) => movie.language === language);
      if (rating) filtered = filtered.filter((movie) => movie.rating >= rating);
      if (activeStatus !== "all") filtered = filtered.filter((movie) => movie.status === activeStatus);
      if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
      else if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
      else filtered.sort((a, b) => b.popularity - a.popularity);

      results.innerHTML = filtered.length
        ? filtered.map((movie) => `<div class="col-6 col-md-4 col-lg-3 movie-result">${renderMovieCard(movie)}</div>`).join("")
        : `<div class="empty-state"><i class="bi bi-film"></i><h3>No movies found</h3><p>Try a different title or adjust your filters.</p></div>`;
      const count = document.getElementById("movie-count");
      if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? "movie" : "movies"} found · ${indianMovieCount} Indian titles in the catalog`;
    }

    [searchInput, ...document.querySelectorAll("#genre-filter, #language-filter, #rating-filter, #sort-filter")].forEach((control) => {
      control.addEventListener(control === searchInput ? "input" : "change", render);
    });
    document.querySelectorAll("[data-status-filter]").forEach((button) => button.addEventListener("click", () => {
      activeStatus = button.dataset.statusFilter;
      document.querySelectorAll("[data-status-filter]").forEach((tab) => tab.classList.toggle("active", tab === button));
      render();
    }));
    document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-view]").forEach((toggle) => toggle.classList.toggle("active", toggle === button));
      results.classList.toggle("list-view", button.dataset.view === "list");
    }));
    render();
  }

  function makeDates() {
    return Array.from({ length: 5 }, (_, offset) => {
      const date = new Date();
      date.setDate(date.getDate() + offset);
      return {
        iso: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`,
        weekday: offset === 0 ? "Today" : date.toLocaleDateString("en-IN", { weekday: "short" }),
        label: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })
      };
    });
  }

  function renderDetails() {
    const container = document.getElementById("movie-detail-content");
    if (!container) return;
    const params = new URLSearchParams(location.search);
    const movie = getMovie(params.get("id")) || getMovie((getSelection() || {}).movieId) || movies[0];
    setMovieSelection(movie);
    document.title = `${movie.title} | CineWave`;
    const selection = getSelection();
    const dates = makeDates();
    const initialDate = dates.some((date) => date.iso === selection.date) ? selection.date : dates[0].iso;
    const coming = movie.status === "coming";
    const cinemaCity = readJSON(KEYS.city, "Mumbai");
    const cinemas = [`${cinemaCity} Central Screens`, `${cinemaCity} Grand Cinema`, `${cinemaCity} Riverside`];
    const selectedCinema = cinemas.includes(selection.cinema) ? selection.cinema : cinemas[0];
    const showDateButtons = dates.map((date) => `<button type="button" class="date-option ${date.iso === initialDate ? "selected" : ""}" data-date="${date.iso}"><strong>${date.weekday}</strong><small>${date.label}</small></button>`).join("");
    const castChips = movie.cast.map((name) => `<span class="cast-chip">${escapeHTML(name)}</span>`).join("");

    container.innerHTML = `
      <section class="detail-hero">
        <img class="detail-backdrop" src="${escapeHTML(movie.banner)}" alt="" aria-hidden="true">
        <div class="container detail-hero-content">
          <img class="detail-poster" src="${escapeHTML(movie.poster)}" alt="${escapeHTML(movie.posterDescription)}">
          <div class="detail-info"><p class="eyebrow">${coming ? escapeHTML(movie.release) : "Now showing"}</p><h1>${escapeHTML(movie.title)}</h1>
            <div class="detail-rating"><i class="bi bi-star-fill"></i> ${movie.rating.toFixed(1)} <span class="text-secondary fw-normal">(${escapeHTML(movie.votes)} ratings)</span></div>
            <div class="detail-tags"><span>${escapeHTML(movie.genre)}</span><span>${movie.duration} min</span><span>${escapeHTML(movie.language)}</span>${movie.origin ? `<span>${escapeHTML(movie.origin)}</span>` : ""}<span>Release ${escapeHTML(movie.releaseDate)}</span><span>${escapeHTML(movie.director)}</span></div>
            <p class="detail-description">${escapeHTML(movie.description)}</p>
            <button type="button" class="btn btn-outline-light btn-sm rounded-pill px-3" data-bs-toggle="modal" data-bs-target="#trailerModal"><i class="bi bi-play-fill me-1"></i> Watch trailer</button>
          </div>
        </div>
      </section>
      <section class="container detail-content"><div class="detail-columns">
        <div><div class="detail-section"><h2>About the movie</h2><p class="text-secondary small">${escapeHTML(movie.description)}</p></div>
          <div class="detail-section"><h2>Cast &amp; crew</h2><p class="text-secondary small mb-3">Directed by ${escapeHTML(movie.director)}</p><div class="cast-list">${castChips}</div></div>
          <div class="detail-section"><h2>Good to know</h2><p class="text-secondary small mb-1"><i class="bi bi-translate me-2 text-danger"></i>${escapeHTML(movie.language)} · ${escapeHTML(movie.genre)} · ${movie.duration} minutes</p><p class="text-secondary small"><i class="bi bi-camera-reels me-2 text-danger"></i>Enjoy the full experience on the big screen.</p></div>
        </div>
        <aside class="booking-widget"><h3>${coming ? "Coming soon" : "Book your seats"}</h3><p>${coming ? `Catch it in cinemas ${escapeHTML(movie.release.replace("Coming ", "from "))}.` : `Choose a show near you in ${escapeHTML(cinemaCity)}.`}</p>
          ${coming ? `<div class="empty-state py-4"><i class="bi bi-calendar-heart"></i><p class="mb-0">We'll save you a seat when tickets arrive.</p></div><a class="btn btn-outline-light mt-3" href="movies.html">Explore now showing</a>` : `
          <label>Choose a date</label><div class="show-dates">${showDateButtons}</div>
          <label>Choose a showtime</label><div class="show-times">${showTimes.map((time, index) => `<button type="button" class="time-option ${time === (selection.time || showTimes[2]) ? "selected" : ""}" data-time="${time}">${time}</button>`).join("")}</div>
          <label for="cinema-select">Cinema</label><select class="form-select mb-3" id="cinema-select">${cinemas.map((cinema) => `<option ${cinema === selectedCinema ? "selected" : ""}>${escapeHTML(cinema)}</option>`).join("")}</select>
          <button type="button" class="btn btn-accent" data-continue-seats>Choose seats · from ${money(Math.max(180, movie.price - 100))}</button>`}
        </aside>
      </div></section>`;

    if (coming) return;
    if (!selection.date || !dates.some((date) => date.iso === selection.date)) updateSelection({ date: initialDate });
    if (!selection.time || !showTimes.includes(selection.time)) updateSelection({ time: showTimes[2] });
    document.querySelectorAll("[data-date]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-date]").forEach((item) => item.classList.toggle("selected", item === button));
      updateSelection({ date: button.dataset.date, seats: [] });
    }));
    document.querySelectorAll("[data-time]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-time]").forEach((item) => item.classList.toggle("selected", item === button));
      updateSelection({ time: button.dataset.time, seats: [] });
    }));
    document.getElementById("cinema-select").addEventListener("change", (event) => updateSelection({ cinema: event.target.value, seats: [] }));
    document.querySelector("[data-continue-seats]").addEventListener("click", () => {
      const current = getSelection();
      if (!current.date || !current.time || !current.cinema) {
        showToast("Choose a date, showtime, and cinema to continue.", "danger");
        return;
      }
      location.href = "seat-selection.html";
    });
  }

  function updateSelection(changes) {
    const selection = getSelection();
    if (!selection) return;
    writeJSON(KEYS.selection, { ...selection, ...changes });
  }

  function displayDate(isoDate) {
    const date = new Date(`${isoDate}T12:00:00`);
    return Number.isNaN(date.getTime()) ? isoDate : date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function renderSeatPage() {
    const container = document.getElementById("seat-page-content");
    if (!container) return;
    const selection = getSelection();
    const movie = selection && getMovie(selection.movieId);
    if (!selection || !movie || movie.status === "coming" || !selection.date || !selection.time) {
      container.innerHTML = `<div class="empty-state my-5"><i class="bi bi-ticket-perforated"></i><h3>Choose a movie and showtime first</h3><p>Pick a film, date, and cinema before selecting your seats.</p><a class="btn btn-accent mt-2" href="movies.html">Explore movies</a></div>`;
      return;
    }
    const selected = new Set(selection.seats || []);
    const prices = { premium: movie.price + 100, gold: movie.price, silver: Math.max(180, movie.price - 100) };
    let seatMarkup = "";
    for (let rowIndex = 0; rowIndex < 8; rowIndex += 1) {
      const row = String.fromCharCode(65 + rowIndex);
      const category = rowIndex < 2 ? "premium" : rowIndex < 5 ? "gold" : "silver";
      const sectionLabel = rowIndex === 0 ? `<div class="category-label">Premium · ${money(prices.premium)} per seat</div>` : rowIndex === 2 ? `<div class="category-label">Gold · ${money(prices.gold)} per seat</div>` : rowIndex === 5 ? `<div class="category-label">Silver · ${money(prices.silver)} per seat</div>` : "";
      seatMarkup += sectionLabel + `<div class="seat-row"><span class="row-label">${row}</span>`;
      for (let group = 0; group < 2; group += 1) {
        seatMarkup += `<div class="seat-group">`;
        for (let colIndex = 1; colIndex <= 5; colIndex += 1) {
          const number = group * 5 + colIndex;
          const seatName = `${row}${number}`;
          const booked = (rowIndex * 3 + number * 2) % 17 === 0 || (rowIndex === 3 && number === 4) || (rowIndex === 6 && number === 8);
          const isSelected = selected.has(seatName);
          seatMarkup += `<button type="button" class="seat ${category} ${booked ? "booked" : ""} ${isSelected ? "selected" : ""}" data-seat="${seatName}" data-category="${category}" ${booked ? `disabled aria-label="Seat ${seatName} booked"` : `aria-label="Seat ${seatName}, ${category}, ${money(prices[category])}"`} aria-pressed="${isSelected}">${number}</button>`;
        }
        seatMarkup += `</div>`;
      }
      seatMarkup += `<span class="row-label">${row}</span></div>`;
    }
    container.innerHTML = `<div class="mb-4"><h1 class="seat-page-title">Pick your perfect seats.</h1><p class="seat-page-subtitle">${escapeHTML(movie.title)} · ${escapeHTML(selection.cinema)} · ${displayDate(selection.date)} · ${escapeHTML(selection.time)}</p></div>
      <section class="seat-layout"><div class="screen-wrap"><div class="screen-curve"></div><div class="screen-label">Screen this way</div></div>
      <div class="seat-legend"><span><i class="legend-seat"></i> Available</span><span><i class="legend-seat selected"></i> Selected</span><span><i class="legend-seat booked"></i> Booked</span><span><i class="legend-seat premium"></i> Premium</span></div>
      <div class="seat-rows" aria-label="Cinema seat layout">${seatMarkup}</div>
      <div class="seat-summary-bar"><div><strong data-seat-count>Choose up to 8 seats</strong><p data-seat-total>Select your seats to see your total.</p></div><button type="button" class="btn btn-accent" data-seat-continue disabled>Continue to summary <i class="bi bi-arrow-right ms-2"></i></button></div></section>`;

    const seatPrices = prices;
    function updateSeatSummary() {
      const names = [...document.querySelectorAll(".seat.selected")].map((seat) => seat.dataset.seat);
      const total = [...document.querySelectorAll(".seat.selected")].reduce((sum, seat) => sum + seatPrices[seat.dataset.category], 0);
      document.querySelector("[data-seat-count]").textContent = names.length ? `${names.length} seat${names.length === 1 ? "" : "s"} selected` : "Choose up to 8 seats";
      document.querySelector("[data-seat-total]").textContent = names.length ? `${names.join(", ")} · ${money(total)}` : "Select your seats to see your total.";
      document.querySelector("[data-seat-continue]").disabled = names.length === 0;
      updateSelection({ seats: names });
    }
    document.querySelectorAll("[data-seat]").forEach((button) => button.addEventListener("click", () => {
      const currentlySelected = document.querySelectorAll(".seat.selected").length;
      if (!button.classList.contains("selected") && currentlySelected >= 8) {
        showToast("You can select up to 8 seats per booking.", "danger");
        return;
      }
      button.classList.toggle("selected");
      button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
      updateSeatSummary();
    }));
    updateSeatSummary();
    document.querySelector("[data-seat-continue]").addEventListener("click", () => {
      const current = getSelection();
      if (!current || !current.seats.length) {
        showToast("Please choose at least one seat.", "danger");
        return;
      }
      location.href = "booking-summary.html";
    });
  }

  function calculatePrice(selection, movie, discount = 0) {
    const prices = { premium: movie.price + 100, gold: movie.price, silver: Math.max(180, movie.price - 100) };
    const ticketSubtotal = selection.seats.reduce((total, name) => total + prices[getSeatCategory(name)], 0);
    const convenience = selection.seats.length * 35;
    const offer = Math.min(discount, ticketSubtotal);
    return { ticketSubtotal, convenience, discount: offer, total: Math.max(0, ticketSubtotal + convenience - offer), count: selection.seats.length };
  }

  function getSeatCategory(name) {
    const rowIndex = name.charCodeAt(0) - 65;
    return rowIndex < 2 ? "premium" : rowIndex < 5 ? "gold" : "silver";
  }

  function renderSummary() {
    const container = document.getElementById("summary-content");
    if (!container) return;
    const confirmedId = new URLSearchParams(location.search).get("confirmed");
    if (confirmedId) {
      const booking = readJSON(KEYS.bookings, []).find((item) => item.id === confirmedId);
      if (booking) {
        container.innerHTML = `<section class="confirmation-card"><div class="confirmation-icon"><i class="bi bi-check2"></i></div><p class="eyebrow">It's a movie moment</p><h1>Your seats are waiting.</h1><p>Your demo booking for <strong>${escapeHTML(booking.movieTitle)}</strong> is confirmed. No payment was processed.</p><div class="confirmation-code">${escapeHTML(booking.id)}</div><p>${escapeHTML(booking.cinema)} · ${escapeHTML(displayDate(booking.date))} · ${escapeHTML(booking.time)}<br>Seats ${escapeHTML(booking.seats.join(", "))} · ${money(booking.total)}</p><div class="d-flex flex-wrap justify-content-center gap-2 mt-4"><a class="btn btn-accent" href="my-bookings.html">View my bookings <i class="bi bi-arrow-right ms-2"></i></a><a class="btn btn-outline-light rounded-pill px-4" href="movies.html">Find another movie</a></div></section>`;
        return;
      }
    }
    const selection = getSelection();
    const movie = selection && getMovie(selection.movieId);
    if (!selection || !movie || !selection.seats || !selection.seats.length) {
      container.innerHTML = `<div class="empty-state my-5"><i class="bi bi-ticket-perforated"></i><h3>Your seats are not selected yet</h3><p>Choose your movie and seats to review a booking summary.</p><a class="btn btn-accent mt-2" href="movies.html">Explore movies</a></div>`;
      return;
    }
    const quote = calculatePrice(selection, movie);
    container.innerHTML = `<div class="summary-layout"><section class="summary-card"><div class="summary-movie"><img class="summary-poster" src="${escapeHTML(movie.poster)}" alt="${escapeHTML(movie.posterDescription)}"><div><p class="eyebrow mb-1">Your movie night</p><h2>${escapeHTML(movie.title)}</h2><p>${escapeHTML(movie.genre)} · ${movie.duration} min · ${escapeHTML(movie.language)}</p><span class="detail-rating"><i class="bi bi-star-fill"></i> ${movie.rating.toFixed(1)}</span></div></div>
        <div class="summary-details"><div class="summary-detail"><i class="bi bi-geo-alt"></i><span>${escapeHTML(selection.cinema)}<small>Cinema</small></span></div><div class="summary-detail"><i class="bi bi-calendar3"></i><span>${escapeHTML(displayDate(selection.date))}<small>Date</small></span></div><div class="summary-detail"><i class="bi bi-clock"></i><span>${escapeHTML(selection.time)}<small>Showtime</small></span></div><div class="summary-detail"><i class="bi bi-people"></i><span>${quote.count} ticket${quote.count === 1 ? "" : "s"}<small>Quantity</small></span></div></div>
        <div class="summary-seats"><small>Your seats</small><strong>${escapeHTML(selection.seats.join(", "))}</strong></div>
      </section><aside class="price-card"><h2>Price details</h2><div class="price-line"><span>Tickets (${quote.count})</span><strong data-ticket-subtotal>${money(quote.ticketSubtotal)}</strong></div><div class="price-line"><span>Convenience fee</span><strong>${money(quote.convenience)}</strong></div><div class="price-line" data-discount-line hidden><span>Coupon discount</span><strong class="text-success" data-discount-amount></strong></div><div class="price-divider"></div><div class="price-line price-total"><span>Total payable</span><strong data-total>${money(quote.total)}</strong></div>
        <form class="coupon-form" data-coupon-form><label class="visually-hidden" for="coupon-code">Coupon code</label><input id="coupon-code" name="coupon" placeholder="Enter coupon code" autocomplete="off"><button type="submit">Apply</button></form><div class="coupon-message" data-coupon-message></div><button class="btn btn-accent" type="button" data-confirm-booking>Confirm demo booking <i class="bi bi-arrow-right ms-2"></i></button><p class="secure-note"><i class="bi bi-info-circle me-1"></i>Demo only. No payment is collected or processed.</p></aside></div>`;
    let discount = 0;
    let appliedCode = "";
    const couponForm = document.querySelector("[data-coupon-form]");
    couponForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.getElementById("coupon-code");
      const code = input.value.trim().toUpperCase();
      const message = document.querySelector("[data-coupon-message]");
      if (code === "WAVE10") discount = Math.round(quote.ticketSubtotal * .10);
      else if (code === "CINE20" && quote.ticketSubtotal >= 500) discount = 100;
      else {
        discount = 0;
        appliedCode = "";
        document.querySelector("[data-discount-line]").hidden = true;
        document.querySelector("[data-total]").textContent = money(quote.total);
        message.textContent = code === "CINE20" ? "CINE20 is valid on ticket totals of ₹500 or more." : "That code didn't work. Try WAVE10 or CINE20.";
        message.style.color = "#ff798f";
        return;
      }
      appliedCode = code;
      document.querySelector("[data-discount-line]").hidden = false;
      document.querySelector("[data-discount-amount]").textContent = `−${money(discount)}`;
      document.querySelector("[data-total]").textContent = money(calculatePrice(selection, movie, discount).total);
      message.textContent = `${code} applied — enjoy the savings.`;
      message.style.color = "#80d5a5";
    });
    document.querySelector("[data-confirm-booking]").addEventListener("click", () => {
      const freshSelection = getSelection();
      if (!freshSelection || !freshSelection.seats || !freshSelection.seats.length) {
        showToast("Your seat selection is missing. Please choose seats again.", "danger");
        location.href = "movies.html";
        return;
      }
      const bookings = readJSON(KEYS.bookings, []);
      const totals = calculatePrice(freshSelection, movie, discount);
      const booking = {
        id: `CW${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
        movieId: movie.id,
        movieTitle: movie.title,
        cinema: freshSelection.cinema,
        date: freshSelection.date,
        time: freshSelection.time,
        seats: freshSelection.seats,
        count: totals.count,
        total: totals.total,
        coupon: appliedCode,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };
      if (!writeJSON(KEYS.bookings, [booking, ...bookings])) return;
      localStorage.removeItem(KEYS.selection);
      location.href = `booking-summary.html?confirmed=${encodeURIComponent(booking.id)}`;
    });
  }

  function renderBookings() {
    const container = document.getElementById("bookings-list");
    if (!container) return;
    const bookings = readJSON(KEYS.bookings, []);
    if (!Array.isArray(bookings) || !bookings.length) {
      container.innerHTML = `<div class="empty-state"><i class="bi bi-ticket-perforated"></i><h3>No movie moments booked yet</h3><p>That first big-screen plan is just a few clicks away.</p><a class="btn btn-accent mt-2" href="movies.html">Explore movies</a></div>`;
      return;
    }
    container.innerHTML = bookings.map((booking) => {
      const movie = getMovie(booking.movieId);
      const poster = movie ? movie.poster : "assets/movie-posters/poster-unavailable.svg";
      const title = movie ? movie.title : booking.movieTitle;
      const posterDescription = movie ? movie.posterDescription : `${title} poster placeholder; official artwork not supplied`;
      return `<article class="booking-card"><img src="${escapeHTML(poster)}" alt="${escapeHTML(posterDescription)}" loading="lazy"><div><p class="eyebrow mb-1">Booking ID · ${escapeHTML(booking.id)}</p><h2>${escapeHTML(title)}</h2><p><i class="bi bi-geo-alt"></i>${escapeHTML(booking.cinema)}</p><p><i class="bi bi-calendar3"></i>${escapeHTML(displayDate(booking.date))} · ${escapeHTML(booking.time)}</p><p><i class="bi bi-ticket"></i>Seats ${escapeHTML((booking.seats || []).join(", "))} · ${money(booking.total)}</p></div><div class="booking-card-actions"><span class="status-pill"><i class="bi bi-check-circle me-1"></i>${escapeHTML(booking.status || "Confirmed")}</span><button class="btn btn-outline-light rounded-pill px-3" type="button" data-view-ticket="${escapeHTML(booking.id)}">View ticket <i class="bi bi-arrow-up-right ms-1"></i></button></div></article>`;
    }).join("");
    container.addEventListener("click", (event) => {
      const button = event.target.closest("[data-view-ticket]");
      if (!button) return;
      const booking = bookings.find((item) => item.id === button.dataset.viewTicket);
      if (!booking) return;
      document.getElementById("ticket-modal-content").innerHTML = `<div class="ticket-preview"><p class="eyebrow">CineWave · Admit ${escapeHTML(booking.count || booking.seats.length)}</p><h3>${escapeHTML(booking.movieTitle)}</h3><p><i class="bi bi-geo-alt me-2"></i>${escapeHTML(booking.cinema)}</p><p><i class="bi bi-calendar3 me-2"></i>${escapeHTML(displayDate(booking.date))} · ${escapeHTML(booking.time)}</p><p><i class="bi bi-ticket me-2"></i>Seats ${escapeHTML(booking.seats.join(", "))}</p><p><i class="bi bi-cash-coin me-2"></i>${money(booking.total)} · Demo booking</p><p class="ticket-code">${escapeHTML(booking.id)}</p></div>`;
      if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(document.getElementById("ticketModal")).show();
    });
  }

  function setupAuthForms() {
    document.querySelectorAll("[data-password-toggle]").forEach((button) => button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.setAttribute("aria-label", showing ? "Hide password" : "Show password");
      button.innerHTML = `<i class="bi bi-eye${showing ? "-slash" : ""}"></i>`;
    }));
    document.querySelectorAll("[data-forgot-password]").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Password recovery is a frontend demo and isn't connected to an account service.", "success");
    }));
    document.querySelectorAll("[data-auth-form]").forEach((form) => form.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = form.querySelector("[data-form-feedback]");
      feedback.classList.remove("error");
      if (!form.checkValidity()) {
        form.reportValidity();
        feedback.textContent = "Please complete the required fields with valid information.";
        feedback.classList.add("error");
        return;
      }
      const data = new FormData(form);
      const email = String(data.get("email") || "").trim().toLowerCase();
      if (form.dataset.authForm === "signup") {
        const user = { name: String(data.get("name") || "").trim(), email, createdAt: new Date().toISOString() };
        if (!writeJSON(KEYS.user, user)) {
          feedback.textContent = "Couldn't save the demo profile in this browser.";
          feedback.classList.add("error");
          return;
        }
        feedback.textContent = "Your demo profile is ready. Taking you to sign in...";
        setTimeout(() => { location.href = "login.html"; }, 900);
      } else {
        const user = readJSON(KEYS.user, null);
        if (!user || user.email !== email) {
          feedback.textContent = "No matching demo profile. Create an account first.";
          feedback.classList.add("error");
          return;
        }
        feedback.textContent = `Welcome back, ${user.name || "movie lover"}! This is a local demo sign-in.`;
        const link = document.querySelector("[data-account-link]");
        if (link) {
          link.href = "my-bookings.html";
          link.textContent = "My account";
        }
      }
    }));
  }

  function setupContactAndNewsletter() {
    const contactForm = document.querySelector("[data-contact-form]");
    if (contactForm) contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = contactForm.querySelector("[data-form-feedback]");
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        feedback.textContent = "Please check your details and message.";
        feedback.classList.add("error");
        return;
      }
      feedback.classList.remove("error");
      feedback.textContent = "Thanks for your note! This demo keeps the message in your browser and doesn't send it.";
      contactForm.reset();
    });
    document.querySelectorAll("[data-newsletter]").forEach((newsletterForm) => {
      newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!newsletterForm.reportValidity()) return;
        const email = newsletterForm.querySelector("input").value.trim().toLowerCase();
        const subscriptions = readJSON(KEYS.newsletter, []);
        if (!subscriptions.includes(email)) subscriptions.push(email);
        if (writeJSON(KEYS.newsletter, subscriptions)) {
          newsletterForm.reset();
          showToast("You're on the list. Look out for the next CineWave update!");
        }
      });
    });
    document.querySelectorAll("[data-search-form], [data-nav-search]").forEach((form) => form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = form.querySelector('input[type="search"]').value.trim();
      location.href = `movies.html${query ? `?q=${encodeURIComponent(query)}` : ""}`;
    }));
  }

  function setupLocationPicker() {
    const storedCity = readJSON(KEYS.city, "Mumbai");
    document.querySelectorAll("[data-location] span").forEach((element) => { element.textContent = storedCity; });
    const modal = document.createElement("div");
    modal.className = "modal fade";
    modal.id = "cityModal";
    modal.tabIndex = -1;
    modal.setAttribute("aria-labelledby", "cityModalTitle");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `<div class="modal-dialog modal-dialog-centered modal-sm"><div class="modal-content modal-dark"><div class="modal-header border-0"><div><p class="eyebrow mb-1">Make it local</p><h2 class="modal-title fs-5" id="cityModalTitle">Choose your city</h2></div><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body pt-0"><div class="city-picker-list">${cities.map((city) => `<button type="button" class="city-picker-option" data-select-city="${city}"><i class="bi bi-geo-alt"></i>${city}<i class="bi bi-arrow-right ms-auto"></i></button>`).join("")}</div></div></div></div>`;
    document.body.appendChild(modal);
    document.querySelectorAll("[data-location]").forEach((button) => button.addEventListener("click", () => {
      if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(modal).show();
    }));
    modal.addEventListener("click", (event) => {
      const option = event.target.closest("[data-select-city]");
      if (!option) return;
      const city = option.dataset.selectCity;
      writeJSON(KEYS.city, city);
      document.querySelectorAll("[data-location] span").forEach((element) => { element.textContent = city; });
      const selection = getSelection();
      if (selection) updateSelection({ cinema: `${city} Central Screens` });
      const cinemaSelect = document.getElementById("cinema-select");
      if (cinemaSelect) {
        cinemaSelect.innerHTML = [`${city} Central Screens`, `${city} Grand Cinema`, `${city} Riverside`]
          .map((cinema) => `<option>${escapeHTML(cinema)}</option>`).join("");
        cinemaSelect.value = `${city} Central Screens`;
      }
      bootstrap.Modal.getOrCreateInstance(modal).hide();
      showToast(`Cinema city set to ${city}.`);
    });
    document.querySelectorAll("[data-city]").forEach((link) => link.addEventListener("click", () => {
      const city = link.dataset.city;
      if (!cities.includes(city)) return;
      writeJSON(KEYS.city, city);
      const selection = getSelection();
      if (selection) updateSelection({ cinema: `${city} Central Screens` });
    }));
  }

  function renderSharedFooter() {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;
    footer.innerHTML = `
      <div class="container">
        <div class="footer-spotlight">
          <div class="footer-spotlight-copy">
            <span class="footer-spotlight-icon" aria-hidden="true"><i class="bi bi-stars"></i></span>
            <div><p class="eyebrow">YOUR NEXT STORY STARTS HERE</p><strong>Make room for a movie moment.</strong></div>
          </div>
          <a class="footer-spotlight-link" href="movies.html">Explore movies <i class="bi bi-arrow-up-right"></i></a>
        </div>
        <div class="footer-grid">
          <div class="footer-brand-column">
            <a class="brand" href="index.html"><span class="brand-mark"><i class="bi bi-ticket-perforated-fill"></i></span><span>Cine<span>Wave</span></span></a>
            <p class="footer-tagline">Feel the Movie. Book the Moment.</p>
            <p class="footer-description">Discover your next favourite, choose a showtime, and get ready for the big screen.</p>
            <div class="footer-social">
              <span>Explore social platforms</span>
              <div class="footer-social-links" aria-label="Social platforms">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              </div>
            </div>
          </div>
          <nav class="footer-column" aria-label="Explore CineWave">
            <h2>Discover</h2>
            <a href="movies.html">All movies</a>
            <a href="movies.html?status=now">Now showing</a>
            <a href="movies.html?status=coming">Coming soon</a>
          </nav>
          <nav class="footer-column" aria-label="Your CineWave account">
            <h2>Your account</h2>
            <a href="login.html">Log in</a>
            <a href="signup.html">Create an account</a>
            <a href="my-bookings.html">My bookings</a>
          </nav>
          <section class="footer-newsletter" aria-labelledby="footer-newsletter-title">
            <p class="eyebrow">THE CINEWAVE EDIT</p>
            <h2 id="footer-newsletter-title">Good stories, straight to your inbox.</h2>
            <p>Hear about fresh picks and movie-night offers.</p>
            <form class="footer-newsletter-form" data-newsletter>
              <label class="visually-hidden" for="footer-newsletter-email">Email address</label>
              <div class="footer-email-control">
                <input id="footer-newsletter-email" type="email" placeholder="Your email address" autocomplete="email" required>
                <button type="submit" aria-label="Subscribe to CineWave updates"><i class="bi bi-arrow-right"></i></button>
              </div>
              <small><i class="bi bi-info-circle"></i> Demo only. Your email stays in this browser; no email is sent.</small>
            </form>
          </section>
        </div>
        <section class="footer-data-tools" aria-label="JSON data backup">
          <div class="footer-data-copy">
            <span class="footer-data-icon" aria-hidden="true"><i class="bi bi-file-earmark-arrow-down"></i></span>
            <div><strong>Your CineWave data, in your hands</strong><small>Download or restore bookings, your demo profile, current selection, and newsletter list as JSON.</small></div>
          </div>
          <div class="footer-data-actions">
            <button type="button" class="footer-data-button" data-export-backup><i class="bi bi-download"></i> Export JSON</button>
            <button type="button" class="footer-data-button secondary" data-import-backup><i class="bi bi-upload"></i> Import backup</button>
            <input type="file" accept=".json,application/json" data-backup-file hidden>
          </div>
          <p class="footer-data-status" data-backup-status role="status" aria-live="polite"></p>
        </section>
        <div class="footer-bottom">
          <span>© <span data-year></span> CineWave. Feel the Movie. Book the Moment.</span>
          <span class="footer-demo-note"><i class="bi bi-shield-check"></i> Frontend demo · No real tickets or payments</span>
          <span class="footer-help-links"><a href="about.html">About</a><a href="contact.html">Contact</a></span>
        </div>
      </div>`;
  }

  function setupSharedUI() {
    document.querySelectorAll(".nav-actions").forEach((actions) => {
      if (actions.querySelector("[data-nav-search]")) return;
      actions.insertAdjacentHTML("afterbegin", `<form class="nav-search" role="search" data-nav-search><label class="visually-hidden" for="nav-movie-search">Search movies</label><input id="nav-movie-search" type="search" placeholder="Find a movie" aria-label="Search movies"><button type="submit" aria-label="Submit movie search"><i class="bi bi-search"></i></button></form>`);
    });
    document.querySelectorAll("[data-year]").forEach((element) => { element.textContent = String(new Date().getFullYear()); });
    const user = readJSON(KEYS.user, null);
    if (user) {
      document.querySelectorAll("[data-account-link]").forEach((link) => {
        link.href = "my-bookings.html";
        link.textContent = user.name ? `Hi, ${user.name.split(" ")[0]}` : "My account";
      });
    }
    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
      window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 420), { passive: true });
      backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
    document.querySelectorAll('a[href="#"]').forEach((link) => link.addEventListener("click", (event) => event.preventDefault()));
  }

  function setupDataBackups() {
    const exportButton = document.querySelector("[data-export-backup]");
    const importButton = document.querySelector("[data-import-backup]");
    const fileInput = document.querySelector("[data-backup-file]");
    const status = document.querySelector("[data-backup-status]");
    if (!exportButton || !importButton || !fileInput) return;
    const report = (message) => {
      if (status) status.textContent = message;
    };
    exportButton.addEventListener("click", () => {
      try {
        const backup = {
          format: "cinewave-data-backup",
          version: 1,
          exportedAt: new Date().toISOString(),
          data: getBackupData()
        };
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
        const objectUrl = URL.createObjectURL(blob);
        const download = document.createElement("a");
        download.href = objectUrl;
        download.download = `cinewave-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(download);
        download.click();
        download.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        report("JSON backup downloaded.");
        showToast("Your CineWave JSON backup is ready.");
      } catch (error) {
        console.error("CineWave could not export browser data.", error);
        report(error.message || "Could not export your data.");
        showToast(error.message || "Could not export your data.", "danger");
      }
    });
    importButton.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const [file] = fileInput.files || [];
      if (!file) return;
      try {
        if (file.size > 5 * 1024 * 1024) throw new Error("Choose a JSON backup smaller than 5 MB.");
        let backup;
        try {
          backup = JSON.parse(await file.text());
        } catch (error) {
          throw new Error("The selected file is not valid JSON.");
        }
        const data = validateBackup(backup);
        if (!window.confirm("Importing this backup replaces your current bookings, demo profile, selection, and newsletter list. Continue?")) {
          report("Import canceled. Your saved data was not changed.");
          return;
        }
        restoreBackupData(data);
        report("Backup imported. Visit My Bookings or refresh to see restored data.");
        showToast("CineWave data restored from your JSON backup.");
      } catch (error) {
        console.error("CineWave could not import browser data.", error);
        report(error.message || "Could not import this backup.");
        showToast(error.message || "Could not import this backup.", "danger");
      } finally {
        fileInput.value = "";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSharedFooter();
    setupSharedUI();
    setupDataBackups();
    setupLocationPicker();
    renderHome();
    setupMoviesPage();
    renderDetails();
    renderSeatPage();
    renderSummary();
    renderBookings();
    setupAuthForms();
    setupContactAndNewsletter();
  });
})();
