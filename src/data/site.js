export const contact = {
  phone: '+44 7771 921072',
  phoneHref: 'tel:+447771921072',
  whatsapp: 'https://wa.me/447771921072',
  email: 'info@rossinioilandgas.com',
  emailHref: 'mailto:info@rossinioilandgas.com',
  hours: 'Monday to Friday, 09:00 to 19:00',
  location: 'United Kingdom',
  response: 'We answer 24/7',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Equipment Rental', to: '/equipment' },
  { label: 'Contact', to: '/contact' },
]

export const sectors = [
  'Oil and gas',
  'Refining and processing',
  'Pipelines',
  'Industrial construction',
  'Fabrication',
  'Shutdowns and maintenance',
  'Equipment rental',
]

export const metrics = [
  { value: '6', label: 'Service lines' },
  { value: '4', label: 'Rental stages' },
  { value: '24/7', label: 'Availability' },
  { value: 'UK', label: 'Based in' },
]

export const services = [
  {
    slug: 'petroleum-industry',
    title: 'Petroleum Industry',
    icon: 'droplet',
    image: './images/service-petroleum.jpg',
    blurb: 'Support for production sites, processing facilities, pipelines and shutdown work.',
    intro:
      'We support petroleum operations at the production and processing end: plants, flowlines and the work that keeps them running.',
    points: [
      'Production and processing facilities',
      'Pipelines and flowlines',
      'Shutdown and maintenance work',
      'Pressure testing and pre commissioning',
    ],
  },
  {
    slug: 'petroleum-and-gas',
    title: 'Petroleum and Gas',
    icon: 'flame',
    image: './images/service-equipment.jpg',
    blurb: 'Hands on support for gas processing, compression and distribution work.',
    intro:
      'We work on gas facilities, compression and pipelines. We can supply the people and equipment for a defined scope.',
    points: [
      'Gas processing and treatment',
      'Compression equipment',
      'Pipelines and distribution',
      'Testing and commissioning',
    ],
  },
  {
    slug: 'industrial-construction',
    title: 'Industrial Construction',
    icon: 'factory',
    image: './images/service-construction.jpg',
    blurb: 'Structural, civil and fabrication work for plants, yards and industrial sites.',
    intro:
      'We handle construction work for industrial sites, from steel and concrete through to fabrication and site supervision.',
    points: [
      'Structural steel',
      'Civil and concrete work',
      'Plant and yard construction',
      'Site supervision',
    ],
  },
  {
    slug: 'mechanical-service',
    title: 'Mechanical Service',
    icon: 'wrench',
    image: './images/service-mechanical.jpg',
    blurb: 'Installation, maintenance and repairs for plant, piping and rotating equipment.',
    intro:
      'We do mechanical work on site: installation, planned maintenance and repairs when something stops working.',
    points: [
      'Piping and installation',
      'Rotating equipment',
      'Shutdown repairs',
      'Testing and commissioning',
    ],
  },
  {
    slug: 'material-engineering',
    title: 'Material Engineering',
    icon: 'layers',
    image: './images/service-material.jpg',
    blurb: 'Help with choosing, sourcing and checking materials for the job.',
    intro:
      'We help with choosing, sourcing and checking materials against what the job needs.',
    points: [
      'Specification',
      'Sourcing and suppliers',
      'Inspection and traceability',
      'Corrosion and coatings',
    ],
  },
  {
    slug: 'equipment-rental',
    title: 'Equipment Rental',
    icon: 'package',
    image: './images/service-generator.jpg',
    blurb: 'Power, air, welding, testing and surface preparation equipment for site work.',
    intro:
      'We rent out equipment for oilfields, yards, pipelines and maintenance work. The fleet is being added in stages.',
    points: [
      'Generators and compressors',
      'Welding machines',
      'Testing and blasting',
      'Site support equipment',
    ],
  },
]

export const stages = [
  {
    id: 'stage-1',
    num: '01',
    tab: 'Stage 1',
    title: 'Core Fleet',
    summary:
      'Generators, compressors, welders, test pumps, light towers and blasting equipment. These are the items most sites ask for first.',
    chips: [
      'Diesel generators (50 to 250 kVA)',
      'Diesel compressors (185 to 750 CFM)',
      'Engine driven welders (300 to 500 A)',
      'Hydrostatic test pumps',
      'Mobile light towers',
      'Sandblasting equipment',
    ],
    note: 'Used for site power, pneumatic tools, welding, pressure testing and steel preparation.',
  },
  {
    id: 'stage-1a',
    num: '1A',
    tab: 'Stage 1A',
    title: 'General Rental & Site Support',
    summary:
      'Pumps, lifts, welding accessories, site cabins and sanitation. The next layer, so a site can be equipped from one place.',
    chips: [
      'Dewatering pumps',
      'Submersible pumps',
      'Industrial welders',
      'TIG welding machines',
      'Welding accessories',
      'Forklifts',
      '5 ton rough terrain forklift',
      'Scissor lifts',
      'Boom lifts',
      'Scaffolding systems',
      'Abrasive blasting pots',
      'Airless painting machines',
      'Industrial vacuum systems',
      'Site cabins',
      'Portable toilets & sanitation',
    ],
    note: 'Useful on construction jobs, shutdowns, camps and general site support.',
  },
  {
    id: 'stage-2',
    num: '02',
    tab: 'Stage 2',
    title: 'Specialist Oilfield Equipment',
    summary:
      'Fishing and downhole tools, drill pipe, casing running tools, mud systems, solids control and well testing. Added when the work calls for it.',
    chips: [
      'Fishing tools',
      'Downhole tools',
      'Drill pipe rental',
      'Casing running tools',
      'Tubular handling',
      'Mud systems',
      'Solids control',
      'Well intervention',
      'Well testing',
      'Nitrogen equipment',
      'Pressure testing',
      'Emergency response',
    ],
    note: 'For drilling, well services and intervention work.',
  },
  {
    id: 'stage-3',
    num: '03',
    tab: 'Stage 3',
    title: 'Full Service Packages',
    summary:
      'A contract can cover equipment, people, maintenance, spares and standby cover, not just the hire itself.',
    chips: [
      'Tools and equipment',
      'Personnel',
      'Maintenance',
      'Spares',
      'Operational support',
      'Standby equipment',
    ],
    note: 'Tell us what the job needs and we will price the package around it.',
  },
]

export const values = [
  {
    icon: 'shield',
    title: 'Safety',
    text: 'We plan the work around safe execution and stop when conditions change.',
  },
  {
    icon: 'compass',
    title: 'Engineering',
    text: 'Scopes, documents and checks done properly, before work starts.',
  },
  {
    icon: 'users',
    title: 'Availability',
    text: 'The phone is answered. We are reachable 24/7.',
  },
  {
    icon: 'layers',
    title: 'One team',
    text: 'Services and equipment from one company, so there are fewer gaps between contractors.',
  },
]

export const steps = [
  {
    num: '01',
    title: 'Brief',
    text: 'Tell us the site, the job and the dates. We ask what we need to know before pricing.',
  },
  {
    num: '02',
    title: 'Scope',
    text: 'We set out the method, equipment and sequence, including the risks.',
  },
  {
    num: '03',
    title: 'Mobilise',
    text: 'People and equipment arrive checked and ready for the site.',
  },
  {
    num: '04',
    title: 'Support',
    text: 'We stay through commissioning, with maintenance and spares where needed.',
  },
]

export const rentalNeeds = [
  'Site power',
  'Compressed air',
  'Welding',
  'Pressure testing',
  'Surface preparation',
  'Access & lifting',
  'Site support',
  'Specialist oilfield',
]
