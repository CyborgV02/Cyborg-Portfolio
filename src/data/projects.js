// =====================================================================
//  PROJECTS: THE ONLY FILE YOU EDIT TO ADD / CHANGE / REMOVE PROJECTS
// =====================================================================
//
//  HOW TO ADD A PROJECT (3 steps, no other code changes needed):
//
//   1. Make a folder:   public/projects/<your-slug>/
//      Put your screenshots and videos inside it.
//   2. Copy the TEMPLATE below into the `projects` list and fill it in.
//   3. Save. Run `npm run dev` to preview, or push to GitHub to publish.
//      The project gets its own page automatically (#/project/<slug>).
//
//  HOW TO REMOVE A PROJECT: delete its block (or add  hidden: true  to hide it).
//  HOW TO REORDER: change `displayOrder` (1 shows first).
//  HOW TO CHOOSE THE BIG PROJECT: set  featured: true  on ONE project.
//  (If none is featured, the project with the lowest displayOrder is the big one.)
//
//  IMAGE PATHS are relative to the  public/  folder, WITHOUT a leading slash:
//     thumbnail: 'projects/my-game/thumb.jpg'
//  Missing image? Leave it as '' (or remove the line): a labelled placeholder
//  box is shown instead, so nothing looks broken.
//
//  ---------------------- TEMPLATE (copy this) -------------------------
//  {
//    id: 'my-game',                  // unique id, any text
//    slug: 'my-game',                // used in the URL; lowercase, no spaces
//    title: 'My Game',               // project name
//    description: 'One line shown on the card.',
//    fullDescription: [              // project page text, one string = one paragraph
//      'First paragraph.',
//      'Second paragraph.',
//    ],
//    category: 'Platformer',         // used to find related projects
//    badges: [                       // optional labels; add url to make a label clickable
//      { label: 'Steam Released', url: 'https://store.steampowered.com/app/...', icon: 'steam' },
//    ],
//    role: 'Gameplay Programmer',    // your role
//    projectType: 'AA Project',      // optional label displayed next to the role
//    organization: 'Studio Name',    // optional studio label displayed beside projectType
//    responsibilities: [             // bullet list on the project page
//      'Built the player controller',
//      'Designed the level flow',
//    ],
//    teamSize: '4',                  // text, e.g. '4' or 'Solo'
//    developmentDuration: '3 months',
//    technologies: ['Unity', 'C#'],  // tags on the project page
//    thumbnail: 'projects/my-game/thumb.jpg',   // card + project page main image
//    gallery: [                      // screenshots (as many as you like)
//      { src: 'projects/my-game/shot1.jpg', alt: 'Boss fight' },
//      { src: 'projects/my-game/shot2.jpg', alt: 'Main menu' },
//    ],
//    videos: [                       // optional. type: 'mp4' | 'youtube' | 'vimeo'
//      { type: 'mp4',     src: 'projects/my-game/trailer.mp4', title: 'Trailer' },
//      { type: 'youtube', src: 'dQw4w9WgXcQ', title: 'Gameplay' },  // src = video ID
//      { type: 'vimeo',   src: '123456789',  title: 'Devlog' },     // src = video ID
//    ],
//    externalLinks: [                // buttons on the project page
//      { label: 'itch.io', url: 'https://you.itch.io/my-game' },
//      { label: 'GitHub',  url: 'https://github.com/you/my-game' },
//      { label: 'Steam',   url: 'https://store.steampowered.com/app/...', icon: 'steam' },
//    ],
//    featured: false,                // true = the big card on the home page
//    displayOrder: 1,                // lower number = shown earlier
//  },
//  ----------------------------------------------------------------------

export const projects = [
  // ===== SAMPLE PROJECTS: DELETE THESE and add your own. =====
  // They only exist so you can see the layout. No images are set on purpose,
  // so grey striped placeholders are shown until you add real screenshots.
  {
    id: 'Cove',
    slug: 'corsair-cove',
    title: 'Corsair Cove',
    description: 'Corsair Cove is an adventurous strategy city builder game set in a world of pirates, exploration, and hidden treasures. Players embark on a journey across mysterious waters, uncovering secrets and facing challenges along the way.',
    fullDescription: [
      'Build a sprawling pirate haven, raise a fleet to explore the high seas, and take on the Crown to keep the Age of Piracy alive! From ale to flintlock pistols, and from scallywags to swashbucklers, you’ll need to manage complex production chains and govern a rowdy crew to reign supreme over the seas!',
    ],
    badges: [
      { label: 'Steam Released', url: 'https://store.steampowered.com/app/1368140/Corsair_Cove/', icon: 'steam' },
    ],
    role: 'Game QA tester',
    projectType: 'AA Project',
    organization: 'Limbic Entertainment',
    responsibilities: ['Conducted post-release game testing to identify, document, and report bugs and gameplay issues.', 'Collaborated closely with developers and game designers to investigate reported issues, communicate findings, and support bug resolution.' , 'Contributed to improving game stability and overall player experience through ongoing QA testing and feedback.'],
    thumbnail: 'projects/corsair-cove/corsair-cove-key-art.webp',
    gallery: [
      { src: 'projects/corsair-cove/corsair-cove-big-statue.webp', alt: 'Corsair Cove big statue' },
      { src: 'projects/corsair-cove/corsair-cove-beauty-shot-2.webp', alt: 'Corsair Cove beauty shot 2' },
      { src: 'projects/corsair-cove/corsair-cove-beauty-shot-3.webp', alt: 'Corsair Cove beauty shot 3' },
    ],
    videos: [],
    externalLinks: [{ label: 'Steam', url: 'https://store.steampowered.com/app/1368140/Corsair_Cove/', icon: 'steam' }],
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'Shade',
    slug: 'Shade',
    title: 'Shade',
    description: 'A game Jam Project',
    fullDescription: 'You play as a vampire making his way back to his castle. You must find your way back while avoiding deadly rays of sunlight piercing through the fog. Watch your surroundings, stay out of the light, and fight off the undead that stand in your way.',
    badges: [
      { label: 'Indie' },
      { label: 'Game Jam' },
    ],
    role: 'Game Programmer & Level Designer',
    technologies: ['Unity','C#'],
    thumbnail: 'projects/shade/shade-thumbnail.webp',
    externalLinks: [
      { label: 'itch.io', url: 'https://sohilalaasar.itch.io/shade' },
    ],
    featured: false,
    displayOrder: 2,
  },
  {
    id: 'Mad-the-Cook',
    slug: 'mad-the-cook',
    title: 'Mad The Cook',
    description: 'GMTK Game Jam.',
    fullDescription: 'At this game you play as a chef student where you will be trained by none other than Chef "Not Gordon Ramsay" himself, compete against other students, rivals and prove yourself.',
    badges: [
      { label: 'Indie' },
      { label: 'Game Jam' },
    ],
    role: 'Game Designer',
    technologies: ['Unity', 'C#'],
    thumbnail: 'projects/mad-the-cook/mad-the-cook-thumbnail.webp',
    externalLinks: [
      { label: 'itch.io', url: 'https://gravityahmed.itch.io/mad-the-cook' },
    ],
    featured: false,
    displayOrder: 3,
  }
];
