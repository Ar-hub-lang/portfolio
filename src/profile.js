// Keep public details here. Only add information you want visitors to see.
export const profile = {
  name: 'Arpit Kamboj',
  email: 'kambojarpit224@gmail.com',
  phone: '9389963996',
  github: 'https://github.com/Ar-hub-lang',
  linkedin: 'https://www.linkedin.com/in/arpit-kamboj-5b3236345/',
  location: 'Dehradun, India',
  resume: './Arpit-Kamboj-Resume.pdf',
  availability: 'Available for work',
  invitation: 'Open to roles & freelance projects',
}

export const projects = [
  {
    name: 'Yug Amrat',
    type: 'E-commerce',
    position: 'left top',
    color: '#bcf525',
    intro: 'A bilingual store for a vermicompost producer.',
    status: 'Client project',
    challenge:
      'YugGramUdyog Sansthan needed a way to sell different pack sizes online. Buyers needed to check delivery to their PIN code before placing an order.',
    approach:
      'I built a Hindi and English storefront with guest checkout, order tracking and a cart that survives a refresh. The server calculates prices from the product catalogue. An admin panel lets the team update stock and prices, while Telegram alerts them to new orders.',
    detail:
      'I designed seven PostgreSQL tables, built more than ten API endpoints and deployed the frontend on Vercel and the API on Ubuntu with Nginx.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    url: 'https://yugamrat.com',
  },
  {
    name: 'Personal AI',
    type: 'Local AI',
    position: 'right top',
    color: '#032aff',
    intro: 'A local assistant that searches my own notes.',
    status: 'In development',
    challenge:
      'Could I run a useful assistant on an 8 GB MacBook Air and choose which documents it reads?',
    approach:
      'I connected a small Qwen model to a FastAPI service and SQLite. My retrieval step looks up passages from files I choose and adds that context to the question before the model answers.',
    detail:
      'The first version runs with Qwen3 1.7B. I’m experimenting with the balance between model size, answer quality and memory use on my laptop.',
    stack: ['Python', 'FastAPI', 'SQLite', 'Qwen3', 'RAG'],
  },
  {
    name: 'Spam Detector',
    type: 'Machine learning',
    position: 'left bottom',
    color: '#ff4b0b',
    intro: 'Two classifiers for suspicious texts and emails.',
    status: 'ML project',
    challenge:
      'A one-line text and a long email can look very different. I wanted to see how separate text representations would work for each format.',
    approach:
      'I trained two Multinomial Naive Bayes models, using TF-IDF for SMS and word counts for email. A React interface sends each message to the corresponding Flask endpoint and shows the prediction.',
    detail:
      'The SMS classifier reached 96.23% accuracy on my project test set. That figure describes this particular evaluation and doesn’t measure real-world protection.',
    stack: ['React', 'Flask', 'Python', 'scikit-learn', 'NLP'],
  },
  {
    name: 'Brain Tumor Detection',
    type: 'Deep Learning',
    position: 'right bottom',
    color: '#cb9afa',
    scan: true,
    intro: 'A CNN that classifies brain MRI scans.',
    status: 'Deep learning project',
    challenge:
      'Could a neural network distinguish MRI scans labeled with a tumor from those labeled without one? I also wanted to see which images it misclassified.',
    approach:
      'I resized the scans, normalized pixel values and reduced image noise. I then trained a convolutional neural network (CNN) in Python to classify each scan.',
    detail:
      'The model reached 96% classification accuracy in my project evaluation. I reviewed precision, recall and a confusion matrix to compare missed tumors with false alarms.',
    stack: ['Python', 'Deep Learning', 'CNN', 'Image Processing'],
  },
]

export const skillGroups = [
  {
    name: 'Frontend',
    tools: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    name: 'Backend',
    tools: ['Node.js', 'Express', 'FastAPI', 'Flask', 'PostgreSQL', 'MongoDB', 'Prisma'],
  },
  {
    name: 'AI & data',
    tools: [
      'Python',
      'scikit-learn',
      'Pandas',
      'NumPy',
      'Deep Learning',
      'CNNs',
      'NLP',
      'Retrieval-augmented generation',
    ],
  },
  { name: 'Deployment', tools: ['Git', 'GitHub', 'Vercel', 'Docker', 'Linux', 'Nginx', 'PM2'] },
]
