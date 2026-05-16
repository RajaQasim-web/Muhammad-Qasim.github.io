/**
 * main.js — All interactive behaviour for Muhammad Qasim's portfolio website.
 * Functions are exported (via assignment to window) for testability.
 */

/**
 * Renders skill badges into the given container element.
 * Creates two labeled subsections: Technical Skills and Soft Skills.
 *
 * @param {string[]} technicalSkills - Array of technical skill names
 * @param {string[]} softSkills - Array of soft skill names
 * @param {HTMLElement} container - The DOM element to render into
 */
function renderSkills(technicalSkills, softSkills, container) {
  // Clear the container
  container.innerHTML = '';

  // Helper to create a group
  function createGroup(label, skills) {
    const group = document.createElement('div');
    group.className = 'skills__group';

    const heading = document.createElement('h3');
    heading.className = 'skills__group-label';
    heading.textContent = label;
    group.appendChild(heading);

    skills.forEach(function(skill) {
      const badge = document.createElement('span');
      badge.className = 'skill-badge';
      badge.textContent = skill;
      group.appendChild(badge);
    });

    return group;
  }

  container.appendChild(createGroup('Technical Skills', technicalSkills));
  container.appendChild(createGroup('Soft Skills', softSkills));
}

window.renderSkills = renderSkills;

/**
 * Renders project cards into the given container element.
 *
 * @param {ProjectData[]} projects - Array of project data objects
 * @param {HTMLElement} container - The DOM element to render into
 */
function renderProjects(projects, container) {
  container.innerHTML = '';

  projects.forEach(function(project) {
    const card = document.createElement('article');
    card.className = 'project-card';

    // Title
    const title = document.createElement('h3');
    title.className = 'project-card__title';
    title.textContent = project.title;
    card.appendChild(title);

    // Description
    const desc = document.createElement('p');
    desc.className = 'project-card__description';
    desc.textContent = project.description;
    card.appendChild(desc);

    // Technologies
    if (project.technologies && project.technologies.length > 0) {
      const techList = document.createElement('div');
      techList.className = 'project-card__tech';
      project.technologies.forEach(function(tech) {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = tech;
        techList.appendChild(tag);
      });
      card.appendChild(techList);
    }

    // Action buttons
    const actions = document.createElement('div');
    actions.className = 'project-card__actions';

    if (project.codeUrl) {
      const codeBtn = document.createElement('a');
      codeBtn.className = 'btn btn--code';
      codeBtn.href = project.codeUrl;
      codeBtn.target = '_blank';
      codeBtn.rel = 'noopener noreferrer';
      codeBtn.textContent = 'View Code';
      actions.appendChild(codeBtn);
    }

    if (project.demoUrl) {
      const demoBtn = document.createElement('a');
      demoBtn.className = 'btn btn--demo';
      demoBtn.href = project.demoUrl;
      demoBtn.target = '_blank';
      demoBtn.rel = 'noopener noreferrer';
      demoBtn.textContent = 'Live Demo';
      actions.appendChild(demoBtn);
    }

    if (!project.codeUrl && !project.demoUrl) {
      const comingSoon = document.createElement('span');
      comingSoon.className = 'badge badge--coming-soon';
      comingSoon.textContent = 'Coming Soon';
      actions.appendChild(comingSoon);
    }

    card.appendChild(actions);
    container.appendChild(card);
  });
}

window.renderProjects = renderProjects;

/**
 * Validates the contact form fields.
 *
 * @param {{ name: string, email: string, message: string }} data
 * @returns {{ valid: boolean, errors: Array<{ fieldId: string, message: string }> }}
 */
function validateForm(data) {
  const errors = [];
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name || !data.name.trim()) {
    errors.push({ fieldId: 'field-name', message: 'Name is required.' });
  }
  if (!data.email || !data.email.trim()) {
    errors.push({ fieldId: 'field-email', message: 'Email is required.' });
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.push({ fieldId: 'field-email', message: 'Please enter a valid email address.' });
  }
  if (!data.message || !data.message.trim()) {
    errors.push({ fieldId: 'field-message', message: 'Message is required.' });
  }

  return { valid: errors.length === 0, errors };
}

window.validateForm = validateForm;

/**
 * Displays inline validation errors next to form fields.
 * @param {Array<{ fieldId: string, message: string }>} errors
 */
function showErrors(errors) {
  // Clear previous errors
  document.querySelectorAll('.form__error').forEach(function(el) {
    el.textContent = '';
  });

  errors.forEach(function(error) {
    const field = document.getElementById(error.fieldId);
    if (field) {
      const errorEl = field.parentElement.querySelector('.form__error');
      if (errorEl) {
        errorEl.textContent = error.message;
      }
    }
  });
}

/**
 * Initialises the contact form with validation and submission handling.
 * @param {HTMLFormElement} form
 */
function initContactForm(form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const data = {
      name: document.getElementById('field-name').value,
      email: document.getElementById('field-email').value,
      message: document.getElementById('field-message').value
    };

    const result = validateForm(data);

    if (!result.valid) {
      showErrors(result.errors);
      return;
    }

    // Clear previous errors
    document.querySelectorAll('.form__error').forEach(function(el) {
      el.textContent = '';
    });

    // Submit to Formspree (replace YOUR_FORM_ID with actual Formspree endpoint)
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(function(response) {
      if (response.ok) {
        form.reset();
        const successEl = document.getElementById('form-success');
        if (successEl) successEl.hidden = false;
      } else {
        const errorEl = document.getElementById('form-error');
        if (errorEl) errorEl.hidden = false;
      }
    })
    .catch(function() {
      const errorEl = document.getElementById('form-error');
      if (errorEl) errorEl.hidden = false;
    });
  });
}

window.initContactForm = initContactForm;

/**
 * Initialises the navigation hamburger menu for mobile viewports.
 */
function initNav() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!navbar || !menuToggle || !navLinks) return;

  // Toggle menu open/closed
  menuToggle.addEventListener('click', function() {
    const isOpen = navbar.classList.toggle('nav--open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      navbar.classList.remove('nav--open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside the nav
  document.addEventListener('click', function(event) {
    if (!navbar.contains(event.target)) {
      navbar.classList.remove('nav--open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

window.initNav = initNav;

/**
 * Sets the text content of the given element to the current calendar year.
 * @param {HTMLElement} element
 */
function updateCopyrightYear(element) {
  element.textContent = new Date().getFullYear();
}

window.updateCopyrightYear = updateCopyrightYear;

document.addEventListener('DOMContentLoaded', function() {
  initNav();

  const skillsContainer = document.getElementById('skills-container');
  if (skillsContainer) {
    renderSkills(technicalSkills, softSkills, skillsContainer);
  }

  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    renderProjects(projects, projectsGrid);
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    initContactForm(contactForm);
  }

  const copyrightYearEl = document.getElementById('copyright-year');
  if (copyrightYearEl) {
    updateCopyrightYear(copyrightYearEl);
  }
});
