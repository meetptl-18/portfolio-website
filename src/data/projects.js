import ss from '../assets/Screenshot 2026-06-16 192845.png'
import ss2 from '../assets/Screenshot 2026-06-16 195559.png'
const projects = [
  {
    id: 1,
    name: "MovieHub",
    image: ss,
    tech: "React, Redux Toolkit, TMDB API",
    desc: "Movie discovery app with trending, search and details.",
    features: [
      "Trending movies",
      "Search functionality",
      "Movie details page",
      "Watchlist feature",
    ],
    github: "https://github.com/meet18p-ptl/MovieHub",
    live: "https://movie-hub-ajr2.vercel.app/",
  },
  {
    id: 2,
    name: "Employee Task System",
    image: ss2,
    tech: "React, Redux, Tailwind",
    desc: "Task management system for employees and admin.",
    features: [
      "Employee management",
      "Task assignment",
      "Status tracking",
      "Dashboard analytics",
    ],
    github: "https://github.com/meet18p-ptl/employee-task-management-system",
    live: "https://employee-task-management-system-pi.vercel.app/",
  },
];
export default projects;