/**
 * Structured SEO & technical data for dedicated /services/[service] pages.
 *
 * Each service maps directly to an offering on /services and targets high-intent
 * global B2B queries (installation, modernization, maintenance, repair,
 * manufacturing/supply, and shaft design consultation) with authentic Shanghai
 * engineering and global export/project context.
 */

export interface ServiceDeliverable {
  label: string;
  value: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroTitle: [string, string];
  heroImage: string;
  heroAlt: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  overview: string[];
  deliverables: ServiceDeliverable[];
  scopeItems: { title: string; description: string }[];
  process: ServiceProcessStep[];
  supportedSystems: { label: string; href: string }[];
  faqs: ServiceFaq[];
  keywords: string[];
}

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    slug: "elevator-manufacturing-supply",
    title: "Elevator & Escalator Manufacturing & Global Supply",
    shortTitle: "Manufacturing & Supply",
    eyebrow: "OEM & PROJECT SUPPLY",
    heroTitle: ["MANUFACTURING &", "GLOBAL SUPPLY"],
    heroImage: "/building-exterior.jpg",
    heroAlt: "Fuji Fenix elevator manufacturing and export supply facility in Shanghai",
    metaTitle:
      "Elevator Manufacturer & Global Supply | Shanghai Factory | Fuji Fenix",
    metaDescription:
      "Made-to-order elevator and escalator manufacturing in Shanghai, China. Factory-tested passenger, home, panoramic, hospital, freight lifts and escalators exported worldwide.",
    summary:
      "Engineered-to-order elevator and escalator production in Jinshan, Shanghai, backed by pre-shipment factory testing, export packing and full project documentation.",
    overview: [
      "Fuji Fenix manufactures passenger, home, high-speed, panoramic, hospital bed, freight and vehicle elevators alongside commercial escalators and moving walks at our Shanghai facility. Every order is built against approved architectural shaft drawings, traffic schedules and finish specifications rather than pulled from generic stock.",
      "For developers, contractors and regional elevator partners worldwide, factory-direct supply ensures consistent component matching across traction machines, VVVF controllers, door operators and cabin interiors. Before dispatch, sub-assemblies undergo electrical, load and safety verification with complete export packing lists, GA drawings and installation manuals prepared for customs and site teams.",
    ],
    deliverables: [
      { label: "Manufacturing Base", value: "Jinshan, Shanghai, China" },
      { label: "Equipment Range", value: "Elevators, Escalators, Moving Walks" },
      { label: "Production Model", value: "Engineered-to-order per shaft" },
      { label: "Export Packing", value: "Sea-freight & container-ready" },
      { label: "Documentation", value: "GA drawings, wiring, test records" },
      { label: "Supply Channels", value: "Developers, EPCs & distributors" },
    ],
    scopeItems: [
      {
        title: "Custom Shaft & Cabin Engineering",
        description:
          "Traction, MRL, machine-room and hydraulic configurations adapted to existing or new-build hoistway dimensions, pit depths and overhead clearances.",
      },
      {
        title: "Drive, Control & Safety Packages",
        description:
          "Permanent magnet gearless traction drives, microprocessor group controllers, regenerative options and multi-beam door protection calibrated per project.",
      },
      {
        title: "Bespoke Architectural Finishes",
        description:
          "Hairline, mirror-etched, titanium gold and wood-grain stainless steel cabins, panoramic laminated glass and LED ceiling systems matched to building interiors.",
      },
      {
        title: "Export Logistics & Compliance Matrix",
        description:
          "Commercial invoices, packing lists, certificates of origin and technical submittals structured for ports across Asia, the Middle East, Africa and global markets.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Specification Freeze",
        description:
          "Confirm shaft dimensions, speed, capacity, stops, voltage and cabin finishes with your project engineers.",
      },
      {
        step: "02",
        title: "GA & Approval Drawings",
        description:
          "Issue general arrangement, reaction load and electrical interface drawings for consultant sign-off.",
      },
      {
        step: "03",
        title: "Shanghai Production & QA",
        description:
          "Fabricate structural, mechanical and control assemblies with factory bench testing and pre-delivery inspection.",
      },
      {
        step: "04",
        title: "Export Packing & Dispatch",
        description:
          "Label crate-by-crate per shaft and ship via Shanghai port with full handover documentation for site installation.",
      },
    ],
    supportedSystems: [
      { label: "Passenger Elevators", href: "/products/elevators/passenger-elevator-cabin" },
      { label: "Home & Villa Elevators", href: "/products/elevators/home-elevators" },
      { label: "Freight & Goods Lifts", href: "/products/elevators/freight-elevators" },
      { label: "Commercial Escalators", href: "/products/escalators-moving-walks/escalator" },
    ],
    faqs: [
      {
        question: "Do you supply complete elevator packages or OEM components?",
        answer:
          "We supply complete engineered-to-order elevator and escalator packages ready for site installation, as well as coordinated replacement assemblies for partner installers and contractors.",
      },
      {
        question: "Can Fuji Fenix adapt units for non-standard building shafts?",
        answer:
          "Yes. Both new developments and tight retrofit hoistways are engineered from your site survey measurements, adjusting car dimensions, counterweight placement and door openings where feasible.",
      },
      {
        question: "What export documentation accompanies each shipment?",
        answer:
          "Shipments include itemized packing lists, commercial invoices, general arrangement drawings, wiring diagrams, factory inspection records and installation manuals.",
      },
    ],
    keywords: [
      "elevator manufacturer",
      "elevator factory China",
      "elevator supplier worldwide",
      "escalator manufacturer",
      "OEM elevator supplier",
      "elevator exporter Shanghai",
    ],
  },
  {
    slug: "elevator-installation-commissioning",
    title: "Elevator & Escalator Installation & Commissioning",
    shortTitle: "Installation & Commissioning",
    eyebrow: "TURNKEY SITE DELIVERY",
    heroTitle: ["INSTALLATION &", "COMMISSIONING"],
    heroImage: "/hero-elevator.jpg",
    heroAlt: "Precision elevator installation and commissioning service",
    metaTitle:
      "Elevator & Escalator Installation & Commissioning Services | Fuji Fenix",
    metaDescription:
      "Professional elevator and escalator installation, shaft alignment, load testing and commissioning guidance for residential, commercial, hospital and transit projects worldwide.",
    summary:
      "Structured shaft preparation, mechanical erection, control calibration and safety commissioning so every elevator and escalator operates smoothly from day one.",
    overview: [
      "Even the finest elevator hardware depends on accurate guide-rail alignment, plumb hoistway tolerances and disciplined commissioning. Fuji Fenix supports installation teams and project contractors with clear plumb-line templates, rail bracket schedules, wiring manuals and remote or coordinated technical supervision from hoistway handover to final load test.",
      "For domestic and partner-led projects globally, our commissioning protocols cover buffer and overspeed governor verification, door-zone leveling accuracy, group-dispatch tuning, emergency rescue operation and ride-comfort vibration checks before public handover.",
    ],
    deliverables: [
      { label: "Pre-Install Audit", value: "Shaft plumb, pit & power check" },
      { label: "Mechanical Erection", value: "Rails, sling, machine & doors" },
      { label: "Drive Tuning", value: "VVVF curve & leveling calibration" },
      { label: "Safety Testing", value: "Governor, safety gear & load tests" },
      { label: "Handover Pack", value: "As-built manuals & rescue guide" },
      { label: "Building Types", value: "Towers, villas, hospitals, malls" },
    ],
    scopeItems: [
      {
        title: "Hoistway Survey & Civil Interface Review",
        description:
          "Verify pit depth, overhead clearance, hoisting beam load rating, sill pockets and three-phase feeder readiness before rigging begins.",
      },
      {
        title: "Guide Rail & Mechanical Alignment",
        description:
          "Precision laser or plumb-line rail setting, car frame squaring, rope tension balancing and landing door clearance adjustment for quiet travel.",
      },
      {
        title: "Controller & Group Dispatch Commissioning",
        description:
          "Shaft learn-run, floor-leveling fine tuning, overload sensor calibration, fireman's return and ARD emergency lowering verification.",
      },
      {
        title: "Final Load & Ride-Quality Verification",
        description:
          "Static and dynamic balance checks, full-load brake holding tests and smooth acceleration/deceleration curve sign-off prior to occupancy.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Readiness Check",
        description:
          "Inspect hoistway dimensions, machine-room or MRL beam readiness and temporary power availability.",
      },
      {
        step: "02",
        title: "Rail & Truss Installation",
        description:
          "Set brackets, guide rails, landing entrances or escalator trusses to millimeter tolerances.",
      },
      {
        step: "03",
        title: "Wiring & Drive Setup",
        description:
          "Complete shaft harnesses, traveling cables, machine encoder alignment and safety circuit checks.",
      },
      {
        step: "04",
        title: "Testing & Handover",
        description:
          "Perform speed, load, rescue and safety-device verification with operator training and handover records.",
      },
    ],
    supportedSystems: [
      { label: "High-Speed Elevators", href: "/products/elevators/high-speed-elevators" },
      { label: "Panoramic Observation Lifts", href: "/products/elevators/panoramic-observation-elevators" },
      { label: "Hospital Bed Elevators", href: "/products/elevators/hospital-bed-elevators" },
      { label: "Moving Walks", href: "/products/escalators-moving-walks/moving-walks" },
    ],
    faqs: [
      {
        question: "How does Fuji Fenix support installation on overseas projects?",
        answer:
          "Depending on the country and project contract, equipment is installed by our appointed regional partner or the buyer's certified installer, backed by factory GA drawings, step-by-step wiring manuals and engineering guidance.",
      },
      {
        question: "What needs to be ready on site before elevator installation starts?",
        answer:
          "A clean, weatherproof hoistway matching approved GA tolerances, finished pit waterproofing, lifting hooks/beams, landing door blockouts and stabilized power supply.",
      },
      {
        question: "How long does commissioning take after mechanical erection?",
        answer:
          "For standard low- to mid-rise passenger units, electrical hookup, shaft learn-run and safety load testing typically take several days to two weeks depending on stops and inspection scheduling.",
      },
    ],
    keywords: [
      "elevator installation services",
      "elevator commissioning",
      "escalator installation",
      "turnkey elevator installation",
      "commercial elevator installation",
      "home lift installation",
    ],
  },
  {
    slug: "elevator-modernization",
    title: "Elevator Modernization & System Upgrades",
    shortTitle: "Modernization & Upgrades",
    eyebrow: "LIFECYCLE UPGRADES",
    heroTitle: ["ELEVATOR", "MODERNIZATION"],
    heroImage: "/about-lobby.jpg",
    heroAlt: "Modernized commercial elevator lobby and cabin system",
    metaTitle:
      "Elevator Modernization & Retrofit Services | Controller & Cabin Upgrades | Fuji Fenix",
    metaDescription:
      "Upgrade aging elevators with gearless traction machines, microprocessor controllers, VVVF door operators and custom cabin interiors while minimizing building downtime.",
    summary:
      "Targeted controller, drive, door and cabin modernization packages that restore ride comfort, energy efficiency and safety compliance in older buildings.",
    overview: [
      "Aging relay or early-generation elevator systems often suffer from frequent leveling faults, jerky stops, high power draw and obsolete spare parts while the core shaft rails and structural framework remain sound. Modernization replaces worn electrical and mechanical bottlenecks without full hoistway reconstruction.",
      "Fuji Fenix designs phased upgrade packages tailored to commercial offices, hotels, hospitals and residential towers — from standalone controller and VVVF door-operator retrofits to full gearless traction replacements and architectural cabin refurbishments.",
    ],
    deliverables: [
      { label: "Upgrade Scope", value: "Partial, modular or full replacement" },
      { label: "Drive Efficiency", value: "PM gearless & VVVF regenerative" },
      { label: "Door Reliability", value: "Closed-loop VVVF door operators" },
      { label: "Safety Additions", value: "Light curtains, ARD & overspeed" },
      { label: "Cabin Refresh", value: "Panels, ceilings, COP/LOP displays" },
      { label: "Downtime Control", value: "Staged bank-by-bank scheduling" },
    ],
    scopeItems: [
      {
        title: "Controller & Dispatch Modernization",
        description:
          "Replace aging control cabinets with solid-state serial-communication controllers, improving floor-to-floor dispatch times and diagnostic clarity.",
      },
      {
        title: "Gearless Machine & Energy Retrofits",
        description:
          "Swap noisy geared motors for compact permanent-magnet gearless machines that reduce energy usage, machine-room heat and oil maintenance.",
      },
      {
        title: "Door Operator & Safety Sensor Upgrades",
        description:
          "Most elevator call-backs originate at landing and car doors. Upgrading to VVVF door drives and full-height infrared curtains dramatically cuts faults.",
      },
      {
        title: "Architectural Cabin & Signal Refurbishment",
        description:
          "New stainless-steel wall cladding, anti-slip flooring, LED lighting, Braille buttons and TFT floor indicators revitalize building tenant perception.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Existing System Audit",
        description:
          "Document current shaft dimensions, rail gauge, motor rating, power supply and reusable steelwork.",
      },
      {
        step: "02",
        title: "Custom Retrofit Package",
        description:
          "Engineer compatible brackets, adapter plates, control cabinets and cabin panels to fit existing clearances.",
      },
      {
        step: "03",
        title: "Phased Replacement",
        description:
          "Take one shaft offline at a time in multi-car banks so building occupants retain continuous service.",
      },
      {
        step: "04",
        title: "Re-Commissioning",
        description:
          "Test safety circuits, emergency power lowering, leveling accuracy and ride quality before return to service.",
      },
    ],
    supportedSystems: [
      { label: "Passenger Elevators", href: "/products/elevators/passenger-elevator-cabin" },
      { label: "High-Speed Elevators", href: "/products/elevators/high-speed-elevators" },
      { label: "Freight Elevators", href: "/products/elevators/freight-elevators" },
      { label: "All Solutions", href: "/solutions" },
    ],
    faqs: [
      {
        question: "When does an elevator need modernization instead of minor repairs?",
        answer:
          "Typical signs include equipment over 15–20 years old, recurring door or relay failures, uneven floor leveling, discontinued spare parts, high electricity consumption or tenant complaints about ride noise.",
      },
      {
        question: "Can existing guide rails and car frames be retained?",
        answer:
          "Yes, when a site inspection confirms the guide rails, brackets and structural frame remain plumb and sound, retaining them saves weeks of civil work and lowers total project cost.",
      },
      {
        question: "How do you keep a multi-elevator building running during upgrades?",
        answer:
          "Modernization is staged one car at a time so adjacent elevators continue serving tenants throughout the project.",
      },
    ],
    keywords: [
      "elevator modernization",
      "elevator modernization services",
      "elevator upgrade",
      "elevator controller retrofit",
      "elevator cabin refurbishment",
      "lift modernization",
    ],
  },
  {
    slug: "elevator-maintenance",
    title: "Preventive Elevator & Escalator Maintenance",
    shortTitle: "Maintenance & Servicing",
    eyebrow: "PREVENTIVE CARE",
    heroTitle: ["MAINTENANCE &", "SERVICING"],
    heroImage: "/escalator.jpg",
    heroAlt: "Preventive elevator and escalator maintenance service",
    metaTitle:
      "Preventive Elevator & Escalator Maintenance Services | Spare Parts | Fuji Fenix",
    metaDescription:
      "Scheduled preventive maintenance, safety inspections, genuine OEM spare parts and lifecycle performance audits for passenger, freight, hospital elevators and escalators.",
    summary:
      "Systematic inspection checklists, lubrication, wear-part replacement and genuine factory spare parts that maximize uptime and extend equipment life.",
    overview: [
      "Elevators and escalators are continuous-duty machines where small adjustments prevent major breakdowns. Scheduled preventive maintenance keeps door tracks clean, wire ropes properly tensioned, brake clearances within spec and safety switches responsive across tens of thousands of daily cycles.",
      "Fuji Fenix supports building owners, facility managers and regional service partners with model-specific maintenance schedules, diagnostic documentation and direct access to genuine OEM spare parts — from encoders and door rollers to main control boards and escalator step chains.",
    ],
    deliverables: [
      { label: "Service Frequency", value: "Monthly / usage-based schedules" },
      { label: "Spare Parts", value: "Direct OEM component supply" },
      { label: "Door & Brake Care", value: "Clearance, contact & sensor checks" },
      { label: "Escalator Care", value: "Step chain, comb & handrail checks" },
      { label: "Audit Records", value: "Checklist & wear-trend logging" },
      { label: "Coverage", value: "Residential, retail, healthcare, transit" },
    ],
    scopeItems: [
      {
        title: "Traction, Brake & Rope Inspection",
        description:
          "Measure brake lining wear, air gaps, sheave groove condition, traction rope tension balance and gear oil or bearing lubrication.",
      },
      {
        title: "Door Mechanics & Safety Edge Tuning",
        description:
          "Clean sill grooves, adjust interlock contacts, verify roller tension and test infrared light curtains to eliminate nuisance shutdowns.",
      },
      {
        title: "Escalator & Moving Walk Servicing",
        description:
          "Inspect comb-plate teeth, step-to-skirt clearances, handrail speed synchronization, drive chains and truss drip pans in high-traffic malls and stations.",
      },
      {
        title: "Genuine Factory Spare Parts Supply",
        description:
          "Fast dispatch of matched PCBs, inverters, contactors, encoders, door belts and sensors directly from Shanghai inventory.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Baseline Condition Audit",
        description:
          "Inspect each unit's fault log, wear components, ride noise and leveling tolerance to set a baseline.",
      },
      {
        step: "02",
        title: "Scheduled Checklists",
        description:
          "Execute structured mechanical, electrical and safety-chain checks on a recurring monthly or bi-weekly cycle.",
      },
      {
        step: "03",
        title: "Proactive Part Replacement",
        description:
          "Replace aging rollers, belts, relays and battery packs before they trigger unplanned stoppages.",
      },
      {
        step: "04",
        title: "Performance Reporting",
        description:
          "Deliver clear inspection logs and upcoming lifecycle budget recommendations to facility management.",
      },
    ],
    supportedSystems: [
      { label: "Commercial Escalators", href: "/products/escalators-moving-walks/escalator" },
      { label: "Moving Walks", href: "/products/escalators-moving-walks/moving-walks" },
      { label: "Passenger Elevators", href: "/products/elevators/passenger-elevator-cabin" },
      { label: "Hospital Bed Lifts", href: "/products/elevators/hospital-bed-elevators" },
    ],
    faqs: [
      {
        question: "How often should commercial elevators and escalators be serviced?",
        answer:
          "High-traffic commercial elevators and public escalators typically require monthly preventive visits, with heavy-duty transit or hospital units often inspected bi-weekly depending on local code and operating hours.",
      },
      {
        question: "Can Fuji Fenix supply spare parts for older installations?",
        answer:
          "Yes. Provide the controller model, serial plate or part photo and our Shanghai parts team will match OEM replacements or compatible upgrade kits.",
      },
      {
        question: "Do preventive maintenance plans reduce emergency call-outs?",
        answer:
          "Yes. Most unplanned shutdowns stem from door interlocks, dirty sills, worn contacts or weak ARD batteries — all caught during routine preventive visits.",
      },
    ],
    keywords: [
      "elevator maintenance",
      "preventive elevator maintenance",
      "escalator maintenance",
      "elevator service company",
      "elevator spare parts",
      "lift maintenance services",
    ],
  },
  {
    slug: "elevator-repair",
    title: "Elevator Repair & 24/7 Emergency Response",
    shortTitle: "Repair & Emergency Response",
    eyebrow: "RAPID DIAGNOSTICS",
    heroTitle: ["REPAIR &", "24/7 RESPONSE"],
    heroImage: "/panoramic.jpg",
    heroAlt: "Elevator repair diagnostics and emergency support",
    metaTitle:
      "Elevator Repair & 24/7 Emergency Support | Diagnostics & Parts | Fuji Fenix",
    metaDescription:
      "Fast elevator and escalator fault diagnosis, component repair, emergency entrapment guidance and rapid spare-part dispatch to restore safe vertical transport.",
    summary:
      "Targeted fault diagnostics, critical component repair and rapid technical support to resolve elevator and escalator downtime safely and quickly.",
    overview: [
      "When a key building elevator or retail escalator stops, every hour of downtime impacts tenants, patients or shoppers. Effective repair starts with accurate root-cause diagnostics — distinguishing intermittent safety-chain drops, encoder noise or inverter faults from mechanical wear so problems do not repeat the next day.",
      "Fuji Fenix pairs remote factory engineering diagnostics with direct spare-part fulfillment and field-service coordination, helping building managers and local maintenance contractors restore equipment to safe, compliant operation.",
    ],
    deliverables: [
      { label: "Support Availability", value: "24/7 emergency hotline" },
      { label: "Fault Triage", value: "Controller fault-code & circuit trace" },
      { label: "Critical Spares", value: "Express air dispatch for urgent parts" },
      { label: "Repair Scope", value: "Drives, boards, doors, ropes, brakes" },
      { label: "Post-Repair Check", value: "Safety circuit & load verification" },
      { label: "Target Fix Rate", value: "98% first-visit diagnostic focus" },
    ],
    scopeItems: [
      {
        title: "Controller & Inverter Fault Resolution",
        description:
          "Decode error histories, IGBT/capacitor failures, encoder feedback glitches and serial communication drops to fix root causes rather than resetting faults.",
      },
      {
        title: "Door Operator & Interlock Repairs",
        description:
          "Repair or replace damaged door skates, belts, motor controllers, lock contacts and sill guides that cause stalled landings.",
      },
      {
        title: "Traction, Brake & Hydraulic Repairs",
        description:
          "Address brake coil wear, oil leaks, seal replacements, bearing noise and rope re-shackling with verified safety margins.",
      },
      {
        title: "Emergency Rescue & Safety Verification",
        description:
          "Restore and test ARD automatic rescue devices, intercoms, emergency lighting and fire-service recall operation.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Rapid Fault Triage",
        description:
          "Capture controller fault codes, symptoms and safety status immediately via phone or technical support.",
      },
      {
        step: "02",
        title: "Root-Cause Diagnosis",
        description:
          "Trace safety chain, door circuit, drive parameters and mechanical clearances systematically.",
      },
      {
        step: "03",
        title: "Repair & Part Replacement",
        description:
          "Install matched factory components or complete tested repairs with proper calibration.",
      },
      {
        step: "04",
        title: "Safety Sign-Off",
        description:
          "Verify leveling, door protection, overspeed interlocks and ride stability before reopening the unit.",
      },
    ],
    supportedSystems: [
      { label: "Passenger Elevators", href: "/products/elevators/passenger-elevator-cabin" },
      { label: "Freight & Goods Lifts", href: "/products/elevators/freight-elevators" },
      { label: "Car & Vehicle Lifts", href: "/products/elevators/car-elevators" },
      { label: "Maintenance Services", href: "/services/elevator-maintenance" },
    ],
    faqs: [
      {
        question: "How quickly can urgent replacement spare parts be dispatched?",
        answer:
          "Common electronic boards, encoders, contactors and door drive parts are stocked for express air courier dispatch from Shanghai once part numbers or photos are confirmed.",
      },
      {
        question: "Do you provide remote troubleshooting support for site technicians?",
        answer:
          "Yes. Our factory engineers assist certified site technicians with fault-code interpretation, parameter checks and wiring diagnostics to speed up repairs.",
      },
      {
        question: "What should building staff do first during an elevator stoppage?",
        answer:
          "Keep passengers calm via the intercom, never force landing doors open, and contact qualified elevator technicians immediately to perform a controlled landing release.",
      },
    ],
    keywords: [
      "elevator repair",
      "elevator repair service",
      "emergency elevator repair",
      "24/7 elevator support",
      "escalator repair",
      "lift breakdown repair",
    ],
  },
  {
    slug: "elevator-design-consultation",
    title: "Elevator Traffic Analysis & Shaft Design Consultation",
    shortTitle: "Design Consultation",
    eyebrow: "PRE-CONSTRUCTION ENGINEERING",
    heroTitle: ["DESIGN", "CONSULTATION"],
    heroImage: "/home-elevator.jpg",
    heroAlt: "Elevator shaft planning, traffic analysis and cabin design consultation",
    metaTitle:
      "Elevator Traffic Analysis & Shaft Design Consultation | GA Drawings | Fuji Fenix",
    metaDescription:
      "Architect and developer elevator consultation: vertical traffic simulation, shaft & pit planning, load calculations, MRL vs machine-room selection and custom cabin interiors.",
    summary:
      "Early-stage traffic studies, hoistway sizing, reaction load schedules and interior finish guidance that prevent costly structural revisions later.",
    overview: [
      "Core elevator sizing decisions made during schematic design dictate structural slab openings, pit depths, machine-room power requirements and tenant waiting times for the life of a building. Fixing an undersized shaft or insufficient overhead clearance after concrete pours is expensive and disruptive.",
      "Fuji Fenix engineers work directly with architects, MEP consultants and developers from concept stage — running traffic handling calculations, recommending optimal group sizes, speeds and MRL vs. machine-room layouts, and producing clean GA and structural reaction drawings ready for tender.",
    ],
    deliverables: [
      { label: "Traffic Modeling", value: "Interval, handling capacity & speed" },
      { label: "Shaft Drawings", value: "Pit, overhead, jamb & MRL layouts" },
      { label: "Structural Data", value: "Pit & machine-room reaction loads" },
      { label: "Electrical Data", value: "kW, starting current & heat load" },
      { label: "Interior Spec", value: "Finishes, lighting & COP options" },
      { label: "Ideal Stage", value: "Concept, tender & value engineering" },
    ],
    scopeItems: [
      {
        title: "Building Traffic & Handling Analysis",
        description:
          "Calculate 5-minute peak handling capacity, average waiting intervals and car sizing for offices, residential towers, hotels and hospitals.",
      },
      {
        title: "MRL vs. Machine-Room & Shaft Optimization",
        description:
          "Balance roof height restrictions, acoustic isolation, service access and high-speed travel demands to select the most efficient drive architecture.",
      },
      {
        title: "Tender GA Drawings & MEP Schedules",
        description:
          "Deliver clear CAD/PDF hoistway plans, door opening schedules, rail bracket forces and power feeder ratings for structural and electrical consultants.",
      },
      {
        title: "Custom Cabin & Material Specification",
        description:
          "Curate matching wall panels, panoramic glazing, ceiling diffusers and antibacterial or heavy-duty finishes tailored to each building tier.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Building Brief Review",
        description:
          "Share building height, floor-to-floor heights, population estimate, core layout and target usage.",
      },
      {
        step: "02",
        title: "Traffic & Core Sizing",
        description:
          "Recommend unit count, rated load, speed, door width and grouping strategy.",
      },
      {
        step: "03",
        title: "Draft GA & Load Submittal",
        description:
          "Issue preliminary hoistway plans, pit/overhead minimums and structural reaction loads for design coordination.",
      },
      {
        step: "04",
        title: "Tender & Budget Alignment",
        description:
          "Finalize specification schedules and commercial budget ranges ready for procurement.",
      },
    ],
    supportedSystems: [
      { label: "Passenger Elevators", href: "/products/elevators/passenger-elevator-cabin" },
      { label: "Home & Villa Elevators", href: "/products/elevators/home-elevators" },
      { label: "High-Speed Elevators", href: "/products/elevators/high-speed-elevators" },
      { label: "China Factory Guide", href: "/blog/elevator-manufacturer-china-shanghai" },
    ],
    faqs: [
      {
        question: "What information do you need for an elevator traffic and shaft study?",
        answer:
          "Send architectural floor plans or core dimensions, number of stops, total travel height, building type (office, residential, hotel, hospital) and estimated peak occupancy.",
      },
      {
        question: "When should an elevator supplier be consulted during building design?",
        answer:
          "Ideally before structural slab and foundation drawings are frozen, so pit depths, overhead clearances, machine-room beams and power risers match exact equipment requirements.",
      },
      {
        question: "Can you advise on MRL versus machine-room elevators for mid- and high-rise projects?",
        answer:
          "Yes. We compare shaft efficiency, acoustic performance, speed ceilings, rescue access and lifecycle cost for your specific rise and local code.",
      },
    ],
    keywords: [
      "elevator design consultation",
      "elevator traffic analysis",
      "elevator shaft drawings",
      "elevator load calculation",
      "elevator project engineering",
      "MRL elevator shaft dimensions",
    ],
  },
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICE_ITEMS.find((item) => item.slug === slug);
}
