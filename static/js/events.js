/* ==========================================================
   GENESIS 2.0 — Explore Events interactions
   Controls the event details popup on the Events page.
   ========================================================== */

(() => {
  // Event information displayed inside the details popup.
  const eventDetails = {
    kaizen: {
      title: 'KAIZEN HACK',
      japanese: '改善',
      description:
        'A team-based software development challenge focused on building innovative solutions within the allotted time.',
      team: '3–4 members',
      schedule: '10:15 AM – 03:15 PM',
      duration: '5 hours (rulebook schedule)',
      format:
        '240-minute live coding and development challenge, followed by a 2–3 minute live demonstration.',
      rules: [
        'Problem statements will be released 48 hours before the event.',
        'Teams must bring their own PowerPoint presentation.',
        'Teams must bring their own laptops and necessary equipment.',
        'Teams are responsible for arranging their own internet connectivity and network access.'
      ],
      note:
        'The PDF lists a 5-hour schedule while describing a 240-minute live challenge plus demonstration. Follow coordinator instructions on the day.'
    },

    sql: {
      title: 'SQL DONJON',
      japanese: '構造',
      description:
        'A two-round database challenge testing SQL knowledge, query skills and logical problem-solving.',
      team: '2 members',
      schedule: '10:30 AM – 11:30 AM',
      duration: '1 hour',
      format:
        'Round 1: Speed MCQs and database output prediction. Round 2: Advanced SQL queries, joins and database problem-solving.',
      rules: [
        'Participate as a team of exactly two members.',
        'Complete both rounds within the time specified by the coordinators.',
        'Follow the prescribed answer and submission instructions announced at the venue.'
      ],
      note: 'The detailed round format is taken from the official rulebook.'
    },

    ai: {
      title: 'AI TANZŌ',
      japanese: '生成',
      description:
        'An AI-powered web development challenge using generative AI tools to create a responsive themed webpage.',
      team: '2 members listed*',
      schedule: '11:30 AM – 12:30 AM*',
      duration: '1 hour (as printed)',
      format:
        'The rulebook describes two rounds. Participants use approved generative AI tools such as ChatGPT or Gemini together with HTML, CSS and Vanilla JavaScript.',
      rules: [
        'Build a webpage based on the topic announced during the event.',
        'Submit prompt-history logs together with the final source code.',
        'Use only the tools and resources permitted by the event coordinators.'
      ],
      note:
        '*The rulebook calls this an individual challenge in its description but lists a two-member team structure. It also prints 12:30 AM as the end time. Both details need organiser confirmation before registrations open.'
    },

    tech: {
      title: 'TECH SENSAI',
      japanese: '知識',
      description:
        'A team-based visual logic challenge involving technology icons, programming concepts, computer science terminology and emerging technology symbols.',
      team: '2 members',
      schedule: '12:30 AM – 01:30 AM*',
      duration: '1 hour (as printed)',
      format:
        'Teams complete assigned visual and logic challenges within the time limit and submit answers in the prescribed format.',
      rules: [
        'Each team must consist of exactly two members, and both must actively participate.',
        'Complete all assigned challenges within the time limit specified by coordinators.',
        'Submit answers in the prescribed format before the deadline; late submissions will not be accepted.',
        'Do not use mobile phones, internet resources or external assistance unless permitted by coordinators.'
      ],
      note:
        '*The official rulebook prints 12:30 AM–1:30 AM. Confirm AM/PM with the organisers before publishing the final schedule.'
    }
  };

  const modal = document.getElementById('event-modal');
  if (!modal) return;

  const modalTitle = document.getElementById('modal-title');
  const modalJapanese = document.getElementById('modal-jp');
  const modalDescription = document.getElementById('modal-description');
  const modalFacts = document.getElementById('modal-facts');
  const modalRules = document.getElementById('modal-rules');
  const modalNote = document.getElementById('modal-note');
  const registerButton = document.getElementById('modal-register');
  let previousFocus = null;

  // Build the fact list from the selected event.
  const renderFacts = (event) => {
    const facts = [
      ['TEAM SIZE', event.team],
      ['SCHEDULE', event.schedule],
      ['DURATION', event.duration],
      ['FORMAT', event.format]
    ];

    modalFacts.replaceChildren();

    facts.forEach(([label, value]) => {
      const item = document.createElement('div');
      const heading = document.createElement('small');
      const detail = document.createElement('b');

      heading.textContent = label;
      detail.textContent = value;
      item.append(heading, detail);
      modalFacts.appendChild(item);
    });
  };

  // Build the rules list safely using text nodes.
  const renderRules = (event) => {
    modalRules.replaceChildren();

    event.rules.forEach((rule) => {
      const listItem = document.createElement('li');
      listItem.textContent = rule;
      modalRules.appendChild(listItem);
    });
  };

  const openEventModal = (eventKey) => {
    const event = eventDetails[eventKey];
    if (!event) return;

    previousFocus = document.activeElement;
    modalTitle.textContent = event.title;
    modalJapanese.textContent = event.japanese;
    modalDescription.textContent = event.description;
    modalNote.textContent = event.note;

    renderFacts(event);
    renderRules(event);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
  };

  const closeEventModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (previousFocus) {
      previousFocus.focus();
    }
  };

  document.querySelectorAll('.event-open').forEach((button) => {
    button.addEventListener('click', () => {
      openEventModal(button.dataset.event);
    });
  });

  modal.querySelectorAll('[data-close]').forEach((element) => {
    element.addEventListener('click', closeEventModal);
  });

  registerButton.addEventListener('click', (event) => {
    if (registerButton.dataset.formUrl) return;

    event.preventDefault();
    window.alert(
      'The official Google registration form will be linked here once the organisers share it.'
    );
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeEventModal();
    }
  });
})();
