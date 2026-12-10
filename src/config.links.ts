export const projects = [
  { name: 'Headers Enricher', description: 'A Traefik middleware plugin for generating and managing HTTP headers from requests, responses and templates.', url: 'https://github.com/lucho00cuba/headers-enricher', tags: ['Go', 'Traefik', 'Cloud'] },
  { name: 'The Game of Life', description: 'An implementation of Conway’s cellular automaton in Go.', url: 'https://github.com/lucho00cuba/the-game-of-life', tags: ['Go', 'Simulation'] },
]

export const resourceGroups = [
  {
    name: 'Books & learning',
    icon: 'mdi:book-open-page-variant-outline',
    links: [
      { name: 'Site Reliability Engineering', description: 'Google’s book on running reliable production systems, available to read online.', url: 'https://sre.google/sre-book/table-of-contents/', type: 'Book' },
      { name: 'The Missing Semester', description: 'A practical course on command-line tools, version control and developer workflows.', url: 'https://missing.csail.mit.edu/', type: 'Course' },
    ],
  },
  {
    name: 'Programming books',
    icon: 'mdi:book-open-page-variant-outline',
    links: [
      { name: 'Learn Go with Tests', description: 'Learn Go and test-driven development through practical examples. Free to read online.', url: 'https://quii.gitbook.io/learn-go-with-tests/', type: 'Go · Book' },
      { name: 'The Go Programming Language', description: 'A comprehensive Go book by Alan Donovan and Brian Kernighan. Selected chapters are available online.', url: 'https://www.gopl.io/', type: 'Go · Book' },
      { name: 'Automate the Boring Stuff with Python', description: 'Learn Python by automating practical tasks. Free to read online.', url: 'https://automatetheboringstuff.com/', type: 'Python · Book' },
      { name: 'The Python Tutorial', description: 'The official introduction to Python for programmers new to the language.', url: 'https://docs.python.org/3/tutorial/', type: 'Python · Tutorial' },
      { name: 'The Rust Programming Language', description: 'The official Rust book, covering ownership, types and building programs. Free to read online.', url: 'https://doc.rust-lang.org/book/', type: 'Rust · Book' },
      { name: 'Rust by Example', description: 'Learn Rust concepts through runnable examples. Free to read online.', url: 'https://doc.rust-lang.org/rust-by-example/', type: 'Rust · Book' },
    ],
  },
  {
    name: 'Cloud, Kubernetes & infrastructure',
    icon: 'mdi:cloud-outline',
    links: [
      { name: 'Kubernetes: Up and Running', description: 'A practical introduction to Kubernetes and cloud-native applications. Commercial book.', url: 'https://www.oreilly.com/library/view/kubernetes-up-and/9781098110192/', type: 'Kubernetes · Book' },
      { name: 'Kubernetes Basics', description: 'Official hands-on tutorials for deploying and exploring applications on Kubernetes.', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', type: 'Kubernetes · Tutorial' },
      { name: 'Terraform: Up & Running', description: 'A practical book on infrastructure as code with Terraform. Commercial book.', url: 'https://www.terraformupandrunning.com/', type: 'Terraform · Book' },
      { name: 'Terraform Tutorials', description: 'Official hands-on tutorials covering Terraform workflows and infrastructure management.', url: 'https://developer.hashicorp.com/terraform/tutorials', type: 'Terraform · Tutorials' },
      { name: 'AWS Well-Architected Framework', description: 'Guidance for designing and operating reliable, secure and cost-effective workloads on AWS.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html', type: 'Cloud · Guide' },
      { name: 'Google Cloud Well-Architected Framework', description: 'Architecture principles and reference material for workloads on Google Cloud.', url: 'https://cloud.google.com/architecture/framework', type: 'Cloud · Guide' },
      { name: 'The Site Reliability Workbook', description: 'Practical approaches to SLOs, monitoring and incident response. Free to read online.', url: 'https://sre.google/workbook/table-of-contents/', type: 'Cloud · Book' },
    ],
  },
  {
    name: 'Documentation & tools',
    icon: 'mdi:tools',
    links: [
      { name: 'Kubernetes', description: 'Guides and reference for container orchestration.', url: 'https://kubernetes.io/docs/home/', type: 'Documentation' },
      { name: 'Terraform', description: 'Infrastructure as code documentation and tutorials.', url: 'https://developer.hashicorp.com/terraform/docs', type: 'Documentation' },
      { name: 'Docker', description: 'Documentation for building and running containers.', url: 'https://docs.docker.com/', type: 'Documentation' },
      { name: 'Prometheus', description: 'Monitoring, metrics and alerting documentation.', url: 'https://prometheus.io/docs/introduction/overview/', type: 'Documentation' },
    ],
  },
]
