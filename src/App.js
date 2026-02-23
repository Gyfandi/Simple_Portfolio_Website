import React from "react";

function App() {
  return (
    <div>
      <header>
        <h1>My Portfolio</h1>
        <nav>
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>
          Hello! I'm a web developer passionate about creating interactive
          websites.
        </p>
      </section>

      <section id="projects">
        <h2>My Projects</h2>
        <div>
          <h3>Project 1</h3>
          <p>Description of project 1.</p>
        </div>
        <div>
          <h3>Project 2</h3>
          <p>Description of project 2.</p>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message sent!");
          }}
        >
          <label>Name:</label>
          <input type="text" required />
          <label>Email:</label>
          <input type="email" required />
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
}

export default App;
