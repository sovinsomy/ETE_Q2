document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('movieForm');
  const tableBody = document.querySelector('#movieTable tbody');
  const movieIdInput = document.getElementById('movieId');
  const titleInput = document.getElementById('title');
  const directorInput = document.getElementById('director');
  const genreInput = document.getElementById('genre');
  const yearInput = document.getElementById('release_year');
  const ratingInput = document.getElementById('rating');

  // Fetch and display movies
  async function loadMovies() {
    try {
      const res = await fetch('/movies');
      const movies = await res.json();
      tableBody.innerHTML = '';
      movies.forEach(movie => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="p-2 border">${movie.id}</td>
          <td class="p-2 border">${movie.title}</td>
          <td class="p-2 border">${movie.director}</td>
          <td class="p-2 border">${movie.genre}</td>
          <td class="p-2 border">${movie.release_year}</td>
          <td class="p-2 border">${movie.rating}</td>
          <td class="p-2 border">
            <button onclick="editMovie(${movie.id})" class="bg-yellow-500 text-white px-2 py-1 rounded mr-2">Edit</button>
            <button onclick="deleteMovie(${movie.id})" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </td>
        `;
        tableBody.appendChild(row);
      });
    } catch (err) {
      console.error(err);
    }
  }

  // Add or update movie
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const movie = {
      title: titleInput.value,
      director: directorInput.value,
      genre: genreInput.value,
      release_year: parseInt(yearInput.value),
      rating: parseFloat(ratingInput.value)
    };
    const id = movieIdInput.value;
    const method = id ? 'PUT' : 'POST';
    const url = id ? `/movies/${id}` : '/movies';
    try {
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movie)
      });
      form.reset();
      movieIdInput.value = '';
      form.querySelector('button').textContent = 'Add Movie';
      loadMovies();
    } catch (err) {
      console.error(err);
    }
  });

  // Edit movie (populate form)
  window.editMovie = async (id) => {
    try {
      const res = await fetch(`/movies`);
      const movies = await res.json();
      const movie = movies.find(m => m.id === id);
      if (movie) {
        movieIdInput.value = movie.id;
        titleInput.value = movie.title;
        directorInput.value = movie.director;
        genreInput.value = movie.genre;
        yearInput.value = movie.release_year;
        ratingInput.value = movie.rating;
        form.querySelector('button').textContent = 'Update Movie';
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete movie
  window.deleteMovie = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await fetch(`/movies/${id}`, { method: 'DELETE' });
        loadMovies();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Initial load
  loadMovies();
});