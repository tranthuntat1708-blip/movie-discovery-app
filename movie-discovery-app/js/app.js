const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/inception.jpg",
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio",
    description: "Một đạo chích chuyên xâm nhập giấc mơ để đánh cắp bí mật."
  },
  {
    id: 2,
    title: "Avatar",
    year: 2009,
    genres: ["Phiêu lưu", "Khoa học viễn tưởng"],
    poster: "images/avatar.jpg",
    director: "James Cameron",
    cast: "Sam Worthington, Zoe Saldana",
    description: "Cuộc chiến sinh tồn giữa con người và người Na'vi trên Pandora."
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genres: ["Hành động", "Tội phạm"],
    poster: "images/batman.jpg",
    director: "Christopher Nolan",
    cast: "Christian Bale, Heath Ledger",
    description: "Batman đối đầu với Joker – kẻ gieo rắc hỗn loạn tại Gotham."
  },
  {
    id: 4,
    title: "Interstellar",
    year: 2014,
    genres: ["Khoa học viễn tưởng", "Chính kịch"],
    poster: "images/interstellar.jpg",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway",
    description: "Hành trình vượt không gian để tìm nơi ở mới cho loài người."
  },
  {
    id: 5,
    title: "Titanic",
    year: 1997,
    genres: ["Lãng mạn", "Chính kịch"],
    poster: "images/titanic.jpg",
    director: "James Cameron",
    cast: "Leonardo DiCaprio, Kate Winslet",
    description: "Câu chuyện tình yêu bi thương trên con tàu Titanic."
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    year: 2019,
    genres: ["Hành động", "Phiêu lưu"],
    poster: "images/endgame.jpg",
    director: "Anthony Russo, Joe Russo",
    cast: "Robert Downey Jr., Chris Evans",
    description: "Biệt đội Avengers đối đầu Thanos trong trận chiến cuối cùng."
  },
  {
    id: 7,
    title: "Parasite",
    year: 2019,
    genres: ["Tâm lý", "Chính kịch"],
    poster: "images/parasite.jpg",
    director: "Bong Joon-ho",
    cast: "Song Kang-ho",
    description: "Sự va chạm giai cấp giữa hai gia đình giàu và nghèo."
  },
  {
    id: 8,
    title: "Spirited Away",
    year: 2001,
    genres: ["Hoạt hình", "Phiêu lưu"],
    poster: "images/spiritedaway.jpg",
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi",
    description: "Cô bé Chihiro lạc vào thế giới linh hồn kỳ ảo."
  },
  {
    id: 9,
    title: "The Conjuring",
    year: 2013,
    genres: ["Kinh dị"],
    poster: "images/conjuring.jpg",
    director: "James Wan",
    cast: "Vera Farmiga, Patrick Wilson",
    description: "Cặp vợ chồng điều tra các hiện tượng siêu nhiên đáng sợ."
  },
  {
    id: 10,
    title: "Forrest Gump",
    year: 1994,
    genres: ["Chính kịch", "Lãng mạn"],
    poster: "images/forrestgump.jpg",
    director: "Robert Zemeckis",
    cast: "Tom Hanks",
    description: "Cuộc đời phi thường của một người đàn ông giản dị."
  },
  {
    id: 11,
    title: "Gladiator",
    year: 2000,
    genres: ["Hành động", "Chính kịch"],
    poster: "images/gladiator.jpg",
    director: "Ridley Scott",
    cast: "Russell Crowe",
    description: "Một vị tướng La Mã bị phản bội và trở thành đấu sĩ."
  },
  {
    id: 12,
    title: "Joker",
    year: 2019,
    genres: ["Tâm lý", "Tội phạm"],
    poster: "images/joker.jpg",
    director: "Todd Phillips",
    cast: "Joaquin Phoenix",
    description: "Hành trình biến đổi của một người đàn ông thành Joker."
  },
  {
    id: 13,
    title: "Your Name",
    year: 2016,
    genres: ["Hoạt hình", "Lãng mạn", "Kỳ ảo"],
    poster: "images/yourname.jpg",
    director: "Makoto Shinkai",
    cast: "Ryunosuke Kamiki",
    description: "Hai con người xa lạ bị hoán đổi thân xác kỳ lạ."
  },
  {
    id: 14,
    title: "The Shawshank Redemption",
    year: 1994,
    genres: ["Chính kịch"],
    poster: "images/shawshank.jpg",
    director: "Frank Darabont",
    cast: "Tim Robbins, Morgan Freeman",
    description: "Hy vọng và tình bạn trong nhà tù Shawshank."
  },
  {
    id: 15,
    title: "La La Land",
    year: 2016,
    genres: ["Lãng mạn", "Âm nhạc"],
    poster: "images/lalaland.jpg",
    director: "Damien Chazelle",
    cast: "Ryan Gosling, Emma Stone",
    description: "Câu chuyện tình yêu giữa âm nhạc và ước mơ tại Los Angeles."
  },
  {
    id: 16,
    title: "Spider-Man: No Way Home",
    year: 2021,
    genres: ["Hành động", "Phiêu lưu"],
    poster: "images/nowayhome.jpg",
    director: "Jon Watts",
    cast: "Tom Holland",
    description: "Spider-Man đối mặt với hậu quả khi danh tính bị lộ."
  },
  {
    id: 17,
    title: "The Matrix",
    year: 1999,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/matrix.jpg",
    director: "The Wachowskis",
    cast: "Keanu Reeves",
    description: "Một thế giới giả lập nơi con người bị kiểm soát bởi máy móc."
  },
  {
    id: 18,
    title: "Up",
    year: 2009,
    genres: ["Hoạt hình", "Phiêu lưu"],
    poster: "images/up.jpg",
    director: "Pete Docter",
    cast: "Ed Asner",
    description: "Chuyến phiêu lưu kỳ diệu bằng những quả bóng bay."
  },
  {
    id: 19,
    title: "Gone Girl",
    year: 2014,
    genres: ["Tâm lý", "Bí ẩn"],
    poster: "images/gonegirl.jpg",
    director: "David Fincher",
    cast: "Ben Affleck, Rosamund Pike",
    description: "Vụ mất tích bí ẩn của một người vợ."
  },
  {
    id: 20,
    title: "Dune",
    year: 2021,
    genres: ["Khoa học viễn tưởng", "Phiêu lưu"],
    poster: "images/dune.jpg",
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet",
    description: "Cuộc chiến quyền lực trên hành tinh sa mạc Arrakis."
  }
];

const movieList = document.getElementById("movieList");

function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie-card";
    div.innerHTML = `
      <img src="${movie.poster}">
      <h4>${movie.title} (${movie.year})</h4>
    `;
    div.onclick = () => openModal(movie);
    movieList.appendChild(div);
  });
}

const genreFilters = document.getElementById("genreFilters");

const genres = [...new Set(movies.flatMap(m => m.genres))];

genres.forEach(g => {
  genreFilters.innerHTML += `
    <label>
      <input type="checkbox" value="${g}"> ${g}
    </label><br>
  `;
});

const searchInput = document.getElementById("searchInput");
let debounceTimer;

function filterMovies() {
  const keyword = searchInput.value.toLowerCase();
  const checkedGenres = [...document.querySelectorAll(
    "#genreFilters input:checked"
  )].map(cb => cb.value);

  let filtered = movies.filter(movie => {
    const matchTitle = movie.title.toLowerCase().includes(keyword);
    const matchGenre =
      checkedGenres.length === 0 ||
      checkedGenres.some(g => movie.genres.includes(g));
    return matchTitle && matchGenre;
  });

  renderMovies(filtered);
}

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(filterMovies, 400);
});

genreFilters.addEventListener("change", filterMovies);

const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");

function openModal(movie) {
  modalBody.innerHTML = `
    <h2>${movie.title}</h2>
    <img src="${movie.poster}" style="width:100%">
    <p><b>Đạo diễn:</b> ${movie.director}</p>
    <p>${movie.description}</p>
  `;
  modal.classList.remove("hidden");
}

document.getElementById("closeModal").onclick = () =>
  modal.classList.add("hidden");

const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
});

renderMovies(movies);
