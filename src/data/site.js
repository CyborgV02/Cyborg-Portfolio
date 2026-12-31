// =====================================================================
//  SITE INFO: your name, intro, links, about text and work experience.
//  This is the ONLY file you need for everything that is not a project.
//  (Projects live in src/data/projects.js.)
// =====================================================================

export const site = {
  // Your name. Shown in the navbar, hero, contact and footer.
  name: 'Ahmed Kamal',

  // Small label above the big headline in the hero.
  title: 'Game Developer',

  // The big hero headline.
  headline: 'Code, creativity, and a little bit of chaos..',

  // Short intro under the headline.
  intro:
    "I'm a game developer specializing in gameplay programming and gameplay systems, backed by a Computer Science background. Currently working in QA at Limbic Entertainment, developing a deeper understanding of game development, quality, and player experience.",

  // Profile picture.
  // 1. Put your photo in the  public/images/  folder (e.g. pfp.jpg)
  // 2. Set the path below to 'images/pfp.jpg'
  // Leave it as '' to show the placeholder box instead.
  pfp: 'images/pfp.webp',
  pfpLabel: 'Me', // small caption under the photo, set '' to hide

  // CV download button (navbar). Put your PDF in  public/  and name it here.
  // Example: public/cv.pdf  ->  cv: 'cv.pdf'
  cv: "Ahmed Kamal's CV.pdf",

  // Contact links. Delete a line to remove that button.
  email: 'ahmedkamalv2@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/CyborgV02' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmed-kamal-b1b295233/' },
    { label: 'itch.io', url: 'https://cyborgv2.itch.io/' },
  ],

  // Text of the "About" section. Each string is one paragraph. Add or remove freely.
  about: [
    'After graduating in Computer Science, I started exploring game development by building small projects and joining game jams. What started as an interest quickly became my main focus, pushing me to experiment with gameplay mechanics, develop systems, and bring ideas to life through games.',
    'Currently I Work in Game QA at Limbic Entertainment GmbH',
  ],

  // WORK EXPERIENCE: newest first. Copy one block to add another job.
  experience: [
    {
      role: 'Game QA Tester',
      company: 'Limbic Entertainment GmbH',
      dates: 'NOV 2026 – PRESENT', // shown in the left column
      current: true,               // true shows the "CURRENT" tag
      summary: 'Post-release QA on Corsair Cove.',
      points: [
        'Gameplay testing',
        'Issue investigation and bug reporting',
        'Working closely with developers and designers to identify and fix issues',
      ],
    },
    {
      role: 'Community Manager',
      company: 'Egypt Game Developers (EGD)',
      dates: 'JAN 2026 – PRESENT',
      current: true,
      voluntary: true,
      tenure: 'One Year',
      points: [
        'Moderated EGD’s Discord, keeping the community welcoming and organized.',
        'Coordinated online talks and Q&As with game-industry professionals.',
        'Helped organize community events and educational sessions.',
        'Supported social content and announcements, collaborating with moderators to foster an engaging, supportive community.',
      ],
    },
  ],
};
