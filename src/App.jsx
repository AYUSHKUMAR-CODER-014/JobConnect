
import { useState } from 'react';
import './App.css';

function App() {
  // Search and location states
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');

  // Stores the job selected by the user
  const [selectedJob, setSelectedJob] = useState(null);

// Authentication states
const [showAuth, setShowAuth] = useState(false);
const [authMode, setAuthMode] = useState('login');
const [userRole, setUserRole] = useState('jobseeker');
  // Sample job data
  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'TechNova Solutions',
      location: 'Bangalore',
      type: 'Full-time',
      salary: '₹3–5 LPA',
      icon: '💻',
      description:
        'Build responsive and user-friendly web applications using HTML, CSS, JavaScript and React.',
      skills: 'HTML, CSS, JavaScript, React',
    },
    {
      id: 2,
      title: 'React Developer',
      company: 'Digital Works',
      location: 'Remote',
      type: 'Remote',
      salary: '₹4–6 LPA',
      icon: '⚛️',
      description:
        'Develop modern web applications using React, reusable components and REST APIs.',
      skills: 'React, JavaScript, HTML, CSS, REST API',
    },
    {
      id: 3,
      title: 'Java Developer',
      company: 'CodeCraft Technologies',
      location: 'Delhi',
      type: 'Full-time',
      salary: '₹3–4 LPA',
      icon: '☕',
      description:
        'Work with Java technologies to develop, test and maintain software applications.',
      skills: 'Java, OOP, SQL, Data Structures',
    },
  ];

  // Filter jobs using search and location
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a className="logo" href="#">
          Job<span>Connect</span>
        </a>

        <div className="nav-links">
          <a href="#jobs">Find Jobs</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

       <button
  className="login-btn"
  onClick={() => {
    setAuthMode('login');
    setShowAuth(true);
  }}
>
  Login / Register
</button>
      </nav>

      <main>

        {/* Hero Section */}
        <section className="hero">
          <span className="hero-tag">
            YOUR CAREER STARTS HERE
          </span>

          <h1>
            Find a job that
            <br />
            <span>builds your future.</span>
          </h1>

          <p>
            Discover opportunities, connect with companies,
            and take the next step in your career.
          </p>

          {/* Search Section */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Job title or company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <button
              onClick={() =>
                document.getElementById('jobs').scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Search Jobs
            </button>
          </div>

          <div className="hero-note">
            Popular searches: React Developer · Java · Python
          </div>
        </section>

        {/* Featured Jobs */}
        <section className="jobs-section" id="jobs">
          <div className="section-heading">
            <div>
              <span className="section-tag">OPPORTUNITIES</span>
              <h2>Featured Jobs</h2>
              <p>
                Explore opportunities selected for your next career move.
              </p>
            </div>

            <span className="job-count">
              {filteredJobs.length} jobs found
            </span>
          </div>

          <div className="job-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <div className="job-top">
                    <div className="company-icon">
                      {job.icon}
                    </div>

                    <span className="job-type">
                      {job.type}
                    </span>
                  </div>

                  <h3>{job.title}</h3>

                  <p className="company-name">
                    {job.company}
                  </p>

                  <div className="job-details">
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>

                  <button
                    className="apply-btn"
                    onClick={() => setSelectedJob(job)}
                  >
                    View Details →
                  </button>
                </article>
              ))
            ) : (
              <p className="empty-message">
                No jobs found. Try another search.
              </p>
            )}
          </div>
        </section>

        {/* Categories */}
        <section className="categories" id="categories">
          <span className="section-tag">EXPLORE</span>
          <h2>Popular Career Categories</h2>

          <div className="category-grid">
            <div className="category-card">
              💻 Software Development
            </div>

            <div className="category-card">
              📊 Data Science
            </div>

            <div className="category-card">
              🎨 UI / UX Design
            </div>

            <div className="category-card">
              🔒 Cyber Security
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="about">
        <h2>JobConnect</h2>
        <p>Connecting talent with opportunity.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>

      {/* Job Details Popup */}
      {selectedJob && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="job-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setSelectedJob(null)}
              aria-label="Close job details"
            >
              ×
            </button>

            <div className="company-icon modal-icon">
              {selectedJob.icon}
            </div>

            <h2 id="job-modal-title">
              {selectedJob.title}
            </h2>

            <p className="company-name">
              {selectedJob.company}
            </p>

            <div className="modal-details">
              <p>📍 Location: {selectedJob.location}</p>
              <p>💼 Job Type: {selectedJob.type}</p>
              <p>💰 Salary: {selectedJob.salary}</p>
            </div>

            <h3>Job Description</h3>
            <p>{selectedJob.description}</p>

            <h3>Required Skills</h3>
            <p>{selectedJob.skills}</p>

            <button
              className="modal-apply-btn"
              onClick={() =>
                alert('Application feature will be added in our next step!')
              }
            >
              Apply Now
            </button>
          </div>
        </div>
      )}

   {/* Login and Registration Popup */}
{showAuth && (
  <div className="auth-overlay" onClick={() => setShowAuth(false)}>
    <div className="auth-modal" onClick={(e) => e.stopPropagation()}>

      <button
        className="auth-close"
        onClick={() => setShowAuth(false)}
      >
        &times;
      </button>

      <h2>{authMode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>

      <p>
        {authMode === 'login'
          ? 'Login to continue to JobConnect'
          : 'Join JobConnect and find your opportunity'}
      </p>

      <div className="auth-tabs">
        <button onClick={() => setAuthMode('login')}>Login</button>
        <button onClick={() => setAuthMode('register')}>Register</button>
      </div>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert('Authentication will be connected to the backend in a later step.');
      }}>

        {authMode === 'register' && (
          <input type="text" placeholder="Full Name" required />
        )}

        <input type="email" placeholder="Email Address" required />

        <input type="password" placeholder="Password" required minLength={6} />

        {authMode === 'register' && (
          <select
            value={userRole}
            onChange={(e) => setUserRole(e.target.value)}
          >
            <option value="jobseeker">Job Seeker</option>
            <option value="recruiter">Recruiter</option>
          </select>
        )}

        <button type="submit" className="auth-submit">
          {authMode === 'login' ? 'Login' : 'Create Account'}
        </button>

      </form>

      <p className="auth-switch">
        {authMode === 'login'
          ? "Don't have an account?"
          : 'Already have an account?'}
        <button
          onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
        >
          {authMode === 'login' ? ' Register' : ' Login'}
        </button>
      </p>

    </div>
  </div>
)} </div>
  );
}

export default App;
