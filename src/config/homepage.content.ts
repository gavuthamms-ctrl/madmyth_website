/**
 * MADMYTH Homepage Content — Single Source of Truth
 *
 * Every editable string on the marketing homepage lives here so copy can be
 * updated in one place without touching section layout or 3D scene code.
 *
 * POLICY:
 * - Zero invented reviews, customer metrics, partner logos, or delivery guarantees.
 * - Unapproved operational details are explicitly marked as owner-editable placeholders.
 */

export const HOMEPAGE_CONTENT = {
  brand: {
    name: "MADMYTH",
    tagline: "Imagine. Customize. Build.",
    regionLabel: "INDIA · INR",
  },

  hero: {
    eyebrow: "Engineering Hardware Workbench",
    headline: "Your Ideas. Engineered Into Reality.",
    supporting:
      "Discover projects, source components and transform your engineering ideas into working solutions.",
    primaryCta: {
      label: "Explore Projects",
      href: "#scene-discovery",
    },
    secondaryCta: {
      label: "Build Your Project",
      href: "#scene-customization",
    },
    scrollCue: "Scroll to inspect assembly",
  },

  universe: {
    eyebrow: "Scene 02 · Engineering Universe",
    heading: "Six sub-assemblies. Zero mystery black boxes.",
    body: "Every MADMYTH build starts from serviceable hardware—documented schematics, verified pinouts, and real bench-tested modules you can inspect, modify, and explain.",
    specCaption: "FIG 01 · PCB / MCU / RF ANTENNA / 2.54MM HEADERS / IMU SENSOR / LIPO BAY",
    subPartCallouts: [
      {
        code: "01",
        name: "4-Layer Substrate",
        detail: "Matte solder-mask PCB with clear silkscreen test points.",
      },
      {
        code: "02",
        name: "Dual-Core RF Module",
        detail: "Shielded wireless MCU with exposed debug headers.",
      },
      {
        code: "03",
        name: "Modular I/O & Power",
        detail: "Swappable sensor breakouts and regulated battery bay.",
      },
    ],
  },

  discovery: {
    eyebrow: "Scene 03 · Project Discovery",
    heading: "Featured Engineering Projects",
    supporting:
      "Ready-to-build hardware kits and complete engineering prototypes priced transparently in INR.",
    emptyStateTitle: "No published projects yet",
    emptyStateDescription:
      "Verified engineering projects will appear here as soon as the catalogue is published from the MADMYTH workbench.",
  },

  customization: {
    eyebrow: "Scene 04 · Custom Development",
    heading: "Start from a brief. Receive a real technical quotation.",
    supporting:
      "Submit your problem statement, preferred microcontroller, sensors, and budget range. Our engineers review feasibility and send an itemized quotation before you pay a rupee.",
    ctaLabel: "Start Your Project",
    playgroundHint:
      "Interactive bench preview: snap hardware modules onto the ghost outline or reset the layout.",
    resetLabel: "Reset modules",
    keyboardAlternative:
      "Keyboard & screen-reader summary: The custom workbench lets you combine a base controller board, wireless RF module, sensor breakout, and battery pack into a custom build request.",
  },

  marketplace: {
    eyebrow: "Scene 05 · Components Marketplace",
    heading: "Genuine components, sourced for real builds.",
    supporting:
      "Browse microcontrollers, sensors, actuators, and power modules with honest stock status—physically available, supplier-confirmed, or made-to-order.",
    popularCategories: [
      "Microcontrollers & Dev Boards",
      "IoT & Wireless Modules",
      "Sensors & Transducers",
      "Motors, Drivers & Robotics",
      "Power Supply & Batteries",
      "PCB, Headers & Bench Hardware",
    ],
    emptyStateTitle: "No published components yet",
    emptyStateDescription:
      "Verified individual components and modules will appear here once inventory records are published.",
  },

  process: {
    eyebrow: "Scene 06 · How MADMYTH Works",
    heading: "From rough schematic to tested hardware in six steps.",
    steps: [
      {
        number: "01",
        title: "Explore",
        description: "Browse published projects, component specs, and reference architectures.",
      },
      {
        number: "02",
        title: "Customize",
        description: "Adjust sensors, enclosures, or firmware—or submit a ground-up custom brief.",
      },
      {
        number: "03",
        title: "Get Quotation",
        description: "Receive an engineer-reviewed technical scope and itemized INR quotation.",
      },
      {
        number: "04",
        title: "Approve",
        description: "Confirm your build scope and complete payment via manual UPI verification.",
      },
      {
        number: "05",
        title: "Build",
        description:
          "Components are sourced, assembled, wired, and bench-tested against your spec.",
      },
      {
        number: "06",
        title: "Deliver",
        description: "Packed securely and dispatched across India with documentation.",
      },
    ],
  },

  trust: {
    eyebrow: "Scene 07 · Quality & Verification",
    heading: "Tested on the bench before it reaches yours.",
    supporting:
      "Every custom build and project kit follows a documented inspection checklist before dispatch—power rail verification, sensor readout check, and firmware boot confirmation.",
    qaChecks: [
      {
        title: "Continuity & Power-Rail Check",
        description:
          "Every board is verified for shorts, regulator output voltage, and safe current draw.",
      },
      {
        title: "Functional Sensor & I/O Test",
        description:
          "Peripherals and wireless links are validated with live bench telemetry before packing.",
      },
      {
        title: "Honest Order-Based Sourcing",
        description:
          "We state clearly whether parts are physically in stock, supplier-confirmed, or made-to-order.",
      },
    ],
    reviewsEmptyTitle: "Reviews appear here after your first verified order",
    reviewsEmptyDescription:
      "MADMYTH publishes feedback strictly from verified completed orders. No synthetic ratings or placeholder testimonials.",
  },

  whyMadmyth: {
    eyebrow: "Why MADMYTH",
    heading: "Built for builders who care how it works.",
    pillars: [
      {
        title: "Transparent INR Pricing",
        description:
          "Itemized quotations and component pricing in Indian Rupees with zero surprise add-ons.",
      },
      {
        title: "Real Engineering Review",
        description:
          "Every custom request is checked for electrical and mechanical feasibility before quotation.",
      },
      {
        title: "Order-Based Component Sourcing",
        description:
          "Stock availability is marked honestly so you never plan around phantom inventory.",
      },
      {
        title: "Documentation Included",
        description:
          "Pin maps, wiring diagrams, and setup instructions stay paired with your hardware.",
      },
    ],
  },

  technologies: {
    eyebrow: "Featured Technologies",
    heading: "Hardware ecosystems supported on our bench",
    items: [
      { name: "ESP32 & Wi-Fi / BLE", note: "Connected IoT nodes, telemetry & OTA firmware" },
      { name: "STM32 & ARM Cortex", note: "Deterministic control loops & industrial I/O" },
      { name: "Arduino & AVR", note: "Rapid academic prototypes & sensor rigs" },
      { name: "Raspberry Pi & Edge Linux", note: "Vision, gateways & local data logging" },
      { name: "LoRa, GSM & RF", note: "Long-range field telemetry & remote monitoring" },
      { name: "Motor Control & Robotics", note: "BLDC, stepper, servo & power-stage drivers" },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Straight answers before you build.",
    items: [
      {
        question: "How does payment work on MADMYTH?",
        answer:
          "During MVP launch, orders and approved quotations are paid via UPI QR / VPA and manually confirmed by the MADMYTH operations team after you submit your payment reference. No third-party card gateway is active yet.",
      },
      {
        question: "How are components sourced and stocked?",
        answer:
          "We operate an honest hybrid model: each item is labelled as Physically available, Supplier-confirmed, Made-to-order, or Temporarily unavailable. Order-based components are procured from verified Indian distributors after order confirmation.",
      },
      {
        question: "How do I request a custom engineering project?",
        answer:
          "Use the Custom Project workflow (launching in the upcoming catalogue phase) to share your idea, target microcontroller, sensors, files, and budget range. An engineer reviews feasibility and issues a formal quotation—provisional ranges are estimates, not final quotations.",
      },
      {
        question: "Where do you ship and what are typical timelines?",
        answer:
          "MADMYTH serves customers across India in INR. Exact dispatch timelines depend on build complexity and component sourcing status and are confirmed in your quotation before payment. [Owner placeholder: add standard courier partners and city dispatch policy when finalized.]",
      },
      {
        question: "What is the cancellation or refund policy?",
        answer:
          "Once a payment is confirmed and order-based sourcing or custom assembly starts, cancellation terms depend on build stage. [Owner placeholder: insert approved refund/warranty SLA window once legal pages are published.]",
      },
    ],
  },

  conclusion: {
    eyebrow: "Scene 08 · Ready for the Bench",
    tagline: "Imagine. Customize. Build.",
    heading: "Bring your next hardware build to life.",
    supporting:
      "Start with a verified project architecture or share your custom specification for technical review.",
    primaryCta: "Explore Projects",
    secondaryCta: "Submit Your Idea",
  },
} as const;
