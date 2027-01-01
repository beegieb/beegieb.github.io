export interface OpenSourceRepo {
  name: string;
  title: string;
  url: string;
  paperUrl?: string;
  paperLabel?: string;
  explorerUrl?: string;
  language: string;
  year: number;
  stars?: number;
  forks?: number;
  featured?: boolean;
  category:
    | 'Research'
    | 'Machine Learning'
    | 'Reinforcement Learning'
    | 'Statistics'
    | 'Optimization'
    | 'Simulation'
    | 'Competitions';
  summary: string;
  highlights: string[];
  tags: string[];
}

/**
 * Curated open-source repositories from https://github.com/beegieb.
 * Edit, reorder, or add entries here — both the Home page (featured items)
 * and the /open-source directory read directly from this list.
 */
export const REPOS: OpenSourceRepo[] = [
  {
    name: 'geometric-dnn',
    title: 'Geometric DNN — Spacetime Clifford Algebra in Neural Networks',
    url: 'https://github.com/beegieb/geometric-dnn',
    paperUrl: 'https://beegieb.github.io/geometric-dnn/',
    paperLabel: 'Paper',
    explorerUrl: 'https://beegieb.github.io/geometric-dnn/explorer/',
    language: 'Python',
    year: 2026,
    featured: true,
    category: 'Research',
    summary:
      'Empirical and mechanistic study of Clifford algebra Cl(p, q) representations and balanced sigmoid-gated geometric attention across 9,369 controlled iso-parameter runs—from finite-group grokking up to 124M-parameter GPT-2 Small trained on 2.5B tokens.',
    highlights: [
      'Orthonormal M₄(ℝ) fused kernel achieves 4.8× speedup over general Cl(3,1) blades (93–96% of standard GPT throughput)',
      'Balanced gated Clifford attention resolves the copy-head conflict, beats standard GPT at 50M and 124M, and reveals a 3-stage causal spacetime circuit',
      'Includes full web paper and zero-backend interactive 50M/124M attention & causal surgery explorer',
    ],
    tags: ['Clifford Algebra', 'LLM Architecture', 'Mechanistic Interpretability', 'PyTorch'],
  },
  {
    name: 'media-landscape',
    title: 'The Media Landscape — Dynamical Systems Study of Attention & Polarization',
    url: 'https://github.com/beegieb/media-landscape',
    paperUrl: 'https://beegieb.github.io/media-landscape/',
    paperLabel: 'Writeup',
    language: 'Python',
    year: 2026,
    featured: true,
    category: 'Research',
    summary:
      'Open-source dynamical systems framework and empirical study testing media–audience feedback, 15-year agenda polarization, platform outrage incentives, paywall friction, and cross-cluster information flow across TV, Wikipedia, Hacker News, YouTube, Podcasts, and Substack.',
    highlights: [
      'Combines 15 years of GDELT TV transcripts, 10 years of Wikipedia attention, 1,680 exact-hour crisis observations, and 26,000+ cross-platform items',
      'Includes a tracked double-blind 300-title semantic outrage benchmark (κ = 0.906) and a 349-edge Substack recommendation network analysis',
      'Self-contained illustrated web writeup with 6 reproducible figures and full Python pipeline',
    ],
    tags: ['Dynamical Systems', 'Empirical Study', 'Network Analysis', 'Python'],
  },
  {
    name: 'kaggle_see_click_fix',
    title: 'See Click Predict Fix — Kaggle 2nd Place',
    url: 'https://github.com/beegieb/kaggle_see_click_fix',
    language: 'Python',
    year: 2014,
    stars: 11,
    forks: 4,
    featured: true,
    category: 'Competitions',
    summary:
      'Complete modeling pipeline behind a 2nd-place finish in Kaggle’s See Click Predict Fix civic-issue prediction competition. Combines Ridge linear models with geospatial and text feature engineering, cross-validation, and cached dataset transformations.',
    highlights: [
      'End-to-end reproducible feature pipeline over civic issue reports and geospatial data',
      'Configurable JSON-driven experiment runner with cross-validation and model caching',
    ],
    tags: ['Ridge Regression', 'Feature Engineering', 'Kaggle', 'scikit-learn'],
  },
  {
    name: 'categorical-algorithm',
    title: 'Distributional RL (Categorical DQN / C51)',
    url: 'https://github.com/beegieb/categorical-algorithm',
    language: 'Python',
    year: 2018,
    featured: true,
    category: 'Reinforcement Learning',
    summary:
      'TensorFlow implementation of the Categorical Algorithm (C51) from Bellemare, Dabney, and Munos (“A Distributional Perspective on Reinforcement Learning”, arXiv:1707.06887), modeling full return distributions rather than scalar Q-values.',
    highlights: [
      'Includes replay buffer, Atari environment wrapper (e.g., Breakout), and JSON model configs',
      'Separate training and evaluation scripts with optional rendering and checkpointing',
    ],
    tags: ['Distributional RL', 'TensorFlow', 'Atari', 'Deep RL'],
  },
  {
    name: 'MultiArmedBandits',
    title: 'Multi-Armed Bandits & Simulator',
    url: 'https://github.com/beegieb/MultiArmedBandits',
    language: 'Python',
    year: 2015,
    stars: 3,
    featured: true,
    category: 'Reinforcement Learning',
    summary:
      'A modular collection of multi-armed bandit algorithms — including Bayesian/Beta Thompson sampling — paired with a simulation harness for benchmarking exploration strategies across repeated trials.',
    highlights: [
      'Supports Bernoulli arms, configurable delayed feedback, and multi-run Monte Carlo trials',
      'Built-in summary reporting, accuracy and cumulative-payout plotting with confidence intervals, and CSV export',
    ],
    tags: ['Bandits', 'Thompson Sampling', 'Simulation', 'Online Decision Making'],
  },
  {
    name: 'bayes-abtest',
    title: 'Bayesian A/B Testing Toolkit',
    url: 'https://github.com/beegieb/bayes-abtest',
    language: 'Python',
    year: 2022,
    featured: false,
    category: 'Statistics',
    summary:
      'Lightweight Python package for Bayesian A/B and multi-variant testing using closed-form conjugate models and Monte Carlo decision scoring across conversion, count, ARPPU, and zero-inflated ARPU metrics.',
    highlights: [
      'Implements Beta-Binomial, Gamma-Poisson (with Empirical Bayes Negative Binomial MLE prior fitting), Inverse-Gamma-Exponential, and compound zero-inflated ARPU models',
      'Computes probability best, absolute expected loss, and relative expected loss with conservative Monte Carlo standard-error bounds',
      'Supports multi-variant one-vs-best and one-vs-control comparisons plus an optional time-window novelty/learning estimator',
    ],
    tags: ['Bayesian Inference', 'A/B Testing', 'Monte Carlo', 'SciPy'],
  },
  {
    name: 'data-science-models',
    title: 'Data Science Models — Engagement, LTV & Bass Diffusion',
    url: 'https://github.com/beegieb/data-science-models',
    language: 'Python',
    year: 2022,
    featured: false,
    category: 'Statistics',
    summary:
      'Lightweight Python library of probabilistic product forecasting models implementing discrete-time Beta-Geometric retention and activity modeling, cohort LTV estimation, and Bass product diffusion curves.',
    highlights: [
      'DiscreteTimeEngagementModel combines Beta-Geometric survival and conditional Beta activity with weighted MLE fitting, LTV, median lifetime, and Monte Carlo trajectory simulation',
      'EngagementModel wraps multi-metric pandas cohort forecasting with automatic scaling across engagement and payment series',
      'BassModel implements closed-form Bass diffusion CDF/PMF curves and bounded SciPy fitting for product adoption forecasting',
    ],
    tags: ['Probabilistic Modeling', 'Retention & LTV', 'Bass Diffusion', 'SciPy'],
  },
  {
    name: 'FTRLProximal',
    title: 'FTRL-Proximal Online Classifier',
    url: 'https://github.com/beegieb/FTRLProximal',
    language: 'Python',
    year: 2016,
    stars: 1,
    forks: 1,
    featured: false,
    category: 'Optimization',
    summary:
      'Clean, standalone Python implementation of the Follow-The-Regularized-Leader (FTRL-Proximal) online learning algorithm with L1/L2 regularization, well suited for high-dimensional sparse classification tasks.',
    highlights: [
      'Lightweight, readable reference implementation with minimal external dependencies',
      'Designed for streaming updates and sparsity-inducing per-coordinate learning rates',
    ],
    tags: ['Online Learning', 'Optimization', 'Sparse Classification'],
  },
  {
    name: 'mltools',
    title: 'ML & Deep Learning Tools from Scratch',
    url: 'https://github.com/beegieb/mltools',
    language: 'Python',
    year: 2014,
    featured: false,
    category: 'Machine Learning',
    summary:
      'A from-scratch Python toolkit implementing both classical linear/nonlinear regression models and neural/generative architectures — including MLPs, Restricted Boltzmann Machines (RBMs & Graph RBMs), and sparse filtering.',
    highlights: [
      'Custom training loop, neural layer abstractions, slice sampler, and weight visualization utilities',
      'Covers supervised regression alongside unsupervised representation learning',
    ],
    tags: ['Deep Learning', 'RBM', 'Sparse Filtering', 'Regression'],
  },
  {
    name: 'discrimination',
    title: 'Schelling-Style Discrimination Models',
    url: 'https://github.com/beegieb/discrimination',
    language: 'Python',
    year: 2019,
    featured: false,
    category: 'Simulation',
    summary:
      'Agent-based simulation code for exploring emergent segregation and group dynamics inspired by Thomas Schelling’s classic threshold model of spatial discrimination.',
    highlights: [
      'Compact Python playground for experimenting with local preference rules and macro-level dynamics',
    ],
    tags: ['Agent-Based Modeling', 'Complex Systems', 'Simulation'],
  },
];

export const FEATURED_REPOS = REPOS.filter((repo) => repo.featured);
