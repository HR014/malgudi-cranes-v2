const products = [
  {
    id: 'single-girder-eot',
    name: 'Single Girder EOT Crane',
    category: 'EOT Cranes',
    slug: 'single-girder-eot',
    capacity: '250 Kg to 10 MT',
    span: 'Up to 34 meters',
    description: 'Single-girder overhead travelling cranes designed for light to medium-duty industrial applications. Built for precision and reliability.',
    features: [
      'Capacity: 250 Kg to 10 MT',
      'Span: Up to 34 meters',
      'Low headroom design available',
      'Manual & motorised options',
      'IS 807, IS 3177 compliant'
    ],
    icon: '🏗️',
    badge: 'Most Popular'
  },
  {
    id: 'double-girder-eot',
    name: 'Double Girder EOT Crane',
    category: 'EOT Cranes',
    slug: 'double-girder-eot',
    capacity: 'Up to 60 MT',
    span: 'Up to 38 meters',
    description: 'Heavy-duty double girder overhead cranes for demanding industrial environments. Top running and under running configurations available.',
    features: [
      'Capacity: Up to 60 MT',
      'Span: Up to 38 meters',
      'PLC automation available',
      'Indoor & outdoor applications',
      'Tandem crane configurations'
    ],
    icon: '⚙️',
    badge: 'Heavy Duty'
  },
  {
    id: 'jib-crane',
    name: 'Jib Crane',
    category: 'Jib Cranes',
    slug: 'jib-crane',
    capacity: 'Up to 5 MT',
    span: 'Max outreach 8 meters',
    description: 'Pillar and wall-mounted jib cranes ideal for workstation applications. Available in manual and motorised versions with 270° or 360° rotation.',
    features: [
      'Max capacity: 5 MT',
      'Max outreach: 8 meters',
      '270° or 360° rotation',
      'Manual & motorised versions',
      'Custom configurations available'
    ],
    icon: '🔩',
    badge: 'Workstation'
  },
  {
    id: 'goliath-crane',
    name: 'Goliath / Gantry Crane',
    category: 'Gantry Cranes',
    slug: 'goliath-crane',
    capacity: '250 Kg to 50 MT',
    span: 'Over 30 meters',
    description: 'Single and double girder gantry cranes for indoor and outdoor applications. Semi-gantry and full gantry configurations with cantilever options.',
    features: [
      'Capacity: 250 Kg to 50 MT',
      'Spans over 30 meters',
      'Indoor & outdoor use',
      'Semi and full gantry options',
      'PLC automation available'
    ],
    icon: '🏭',
    badge: 'Outdoor Ready'
  },
  {
    id: 'wire-rope-hoist',
    name: 'Wire Rope Hoist',
    category: 'Hoists',
    slug: 'wire-rope-hoist',
    capacity: '500 Kg to 60 MT',
    span: 'Dual Speed Design',
    description: 'Modular wire rope hoists designed for reliability, performance and high operating safety. Imported gearboxes and motors for minimal noise.',
    features: [
      'SWL: 500 Kg to 60 MT',
      'Dual speed design',
      'Low headroom option',
      'Modular construction',
      'Low maintenance design'
    ],
    icon: '⛓️',
    badge: 'High Performance'
  },
  {
    id: 'monorail-crane',
    name: 'Monorail Crane',
    category: 'Monorail Systems',
    slug: 'monorail-crane',
    capacity: '125 Kg to 3200 Kg',
    span: 'Custom spans',
    description: 'Underslung travelling cranes for streamlined material handling along defined paths. Ideal for assembly lines and production facilities.',
    features: [
      'Capacity: 125 Kg to 3200 Kg',
      'Lifting speed: up to 10/2.5 m/min',
      'Straight & curved tracks',
      'Low installation height',
      'IS standard compliant'
    ],
    icon: '🛤️',
    badge: 'Assembly Line'
  }
];

const stats = [
  { value: '20+', label: 'Years of Excellence' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '60 MT', label: 'Max Lifting Capacity' },
  { value: '38m', label: 'Max Span Achieved' },
];

const certifications = [
  'ISO 9001:2015 Certified',
  'IS 807 Compliant',
  'IS 3177 Compliant',
  'IS 4137 Compliant',
  'CarlStahl Authorized Partner'
];

const testimonials = [
  {
    name: 'Rajesh Kumar',
    company: 'Kumar Industries, Pune',
    text: 'Malgudi Cranes delivered an exceptional double girder EOT crane for our facility. Their installation team was professional and the crane has been running flawlessly for 3 years.',
    rating: 5
  },
  {
    name: 'Suresh Patil',
    company: 'Patil Engineering Works',
    text: 'Outstanding quality and service. The jib crane they installed at our workstation has significantly improved our productivity. Highly recommended.',
    rating: 5
  },
  {
    name: 'Arvind Sharma',
    company: 'Sharma Manufacturing Ltd.',
    text: 'We have purchased 4 cranes from Malgudi over the years. Each one has been built to exact specifications with consistent quality. A reliable partner.',
    rating: 5
  }
];

module.exports = { products, stats, certifications, testimonials };
