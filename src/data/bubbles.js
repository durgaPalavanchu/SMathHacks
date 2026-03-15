export const bubbleTree = {
  id: 'root',
  label: 'Ocean Theme', // Invisible root node
  isHidden: true,
  children: [
    {
      id: 'problems',
      label: 'Problems: Ocean Noise Pollution',
      children: [
        { 
          id: 'what-is-noise', 
          label: 'What is Noise Pollution in the Ocean?', 
          content: 'Ocean noise pollution is unwanted sound in the marine environment caused by human activity.\n\nIt can interfere with marine life communication, navigation, and feeding, especially for whales, dolphins, and fish.\n\nUnlike air noise, underwater sound travels farther and faster, so even distant sources can be disruptive.' 
        },
        { 
          id: 'impacts', 
          label: 'Impacts on Marine Life', 
          content: 'Communication disruption: Whales and dolphins rely on sonar clicks and songs to communicate. Noise masks their calls.\n\nNavigation issues: Many species use echolocation; loud noise can confuse them.\n\nStress & Behavior Changes: Fish, turtles, and mammals can avoid noisy areas or show increased stress hormones.\n\nStrandings & Injuries: Loud sonar or explosions can lead to mass strandings or hearing damage.\n\nEcosystem Effects: Disturbance of prey/predator patterns can ripple through the food chain.' 
        },
        { 
          id: 'why-care', 
          label: 'Why Humans Should Care', 
          content: 'Healthy oceans = healthy fish populations = sustainable fisheries.\n\nNoise pollution indicates our footprint in the oceans and can affect tourism and coastal economies.\n\nProtecting ocean soundscapes helps preserve biodiversity.' 
        }
      ]
    },
    {
      id: 'noise-cancellation',
      label: 'Noise cancelation',
      size: 'large',
      content: 'Interactive content: Noise cancelation technology uses destructive interference to reduce underwater noise. By emitting sound waves with the exact same amplitude but inverted phase, it can cancel out the target noise, protecting marine habitats.'
    },
    {
      id: 'echobot',
      label: 'EchoBot',
      type: 'ai'
    },
    {
      id: 'human-creation',
      label: 'Human creation',
      children: [
        {
          id: 'shipping',
          label: 'Shipping Noise',
          content: 'Impact: Ships create continuous low- to mid-frequency noise that can travel long distances underwater. This interferes with marine mammals’ communication, navigation, and hunting.',
          children: [
            { id: 'oil-tankers', label: 'Oil Tankers', content: 'Large engines and propellers produce constant low-frequency hum.\n\nNoise can mask whale songs over tens of kilometers.' },
            { id: 'bulk-carrier', label: 'Bulk Carrier Ships', content: 'Heavy cargo engines generate vibration and low-frequency sounds.\n\nFrequent routes near coasts increase chronic noise pollution for nearby marine life.' },
            { id: 'cruise-ships', label: 'Cruise Ships', content: 'High-powered engines plus onboard entertainment systems create both low- and mid-frequency noise.\n\nFrequent stops in shallow waters can disturb dolphin habitats.' },
            { id: 'ferries', label: 'Ferries', content: 'Constant near-shore traffic; produces mid-frequency noise affecting fish and invertebrates.' },
            { id: 'lng-lpg', label: 'LNG/LPG Carrier Ships', content: 'Specialized engines and compressors add mechanical noise.\n\nNoise can disrupt feeding behaviors in deep-diving species.' },
            { id: 'fishing-trawlers', label: 'Fishing Trawlers', content: 'Trawling engines + net winches create repetitive mid-frequency noise.\n\nDisturbs both fish and seabed organisms.' },
            { id: 'naval-ships', label: 'Naval (Military) Ships', content: 'High-powered engines and sonar equipment produce loud noise.\n\nCan temporarily or permanently damage marine mammal hearing.' },
            { id: 'research-vessels', label: 'Research Vessels', content: 'Propulsion and equipment noise can interfere with local marine studies and marine life.' }
          ]
        },
        {
          id: 'sonar',
          label: 'Military Sonar Systems',
          content: 'Impact: Sonar produces high-intensity sound pulses; can cause hearing damage, strandings, and disorientation in marine mammals.',
          children: [
            { id: 'mfas', label: 'Mid-Frequency Active Sonar (MFAS)', content: 'Used for detecting submarines.\n\nCan cause temporary or permanent hearing loss in whales and dolphins.' },
            { id: 'lfas', label: 'Low-Frequency Active Sonar (LFAS)', content: 'Used for long-range detection.\n\nNoise propagates over hundreds of kilometers underwater.' },
            { id: 'sonobuoys', label: 'Sonobuoys', content: 'Dropped from aircraft or ships; emit pings for sub detection.\n\nContinuous operation adds to background noise.' },
            { id: 'hull-mounted', label: 'Hull-Mounted Sonar', content: 'Sonar devices attached to ships’ hulls.\n\nConstant mid-frequency sound impacts local marine populations.' },
            { id: 'towed-array', label: 'Towed Array Sonar', content: 'Towed behind ships for detecting quiet submarines.\n\nNoise extends along towing path, affecting large areas.' }
          ]
        },
        {
          id: 'mining',
          label: 'Deep-Sea Mining',
          content: 'Impact: Mining generates continuous low- and mid-frequency noise; vibrations disrupt seabed ecosystems and marine life communication.',
          children: [
            { id: 'seabed-crawlers', label: 'Seafloor Mining Robots (Seabed Crawlers)', content: 'Crawl along the ocean floor collecting minerals.\n\nProduce constant mechanical noise and vibrations.' },
            { id: 'hydraulic-suction', label: 'Hydraulic Suction Collectors', content: 'Suction pumps disturb sediment and create loud underwater hums.' },
            { id: 'drilling-machines', label: 'Drilling Machines', content: 'Drill into seabed for minerals; high-intensity, mid-frequency noise.' },
            { id: 'riser-lifting', label: 'Riser and Lifting Systems', content: 'Transport mined material to surface; adds motor and pump noise.' },
            { id: 'support-ships', label: 'Support Mining Ships', content: 'Engines and machinery on deck add low-frequency background noise.' }
          ]
        },
        {
          id: 'explosions',
          label: 'Underwater Explosions',
          content: 'Impact: Explosions produce sudden, intense shock waves; can injure or kill marine life, cause strandings, and damage habitats.',
          children: [
            { id: 'depth-charges', label: 'Depth Charges', content: 'Military anti-submarine weapon; detonates at a set depth.\n\nCan kill or disorient marine mammals and fish nearby.' },
            { id: 'naval-mines', label: 'Naval Mines', content: 'Explode when ships pass; produce intense shock waves.' },
            { id: 'torpedoes', label: 'Torpedoes', content: 'Explosive propulsion and impact; high-intensity noise.' },
            { id: 'underwater-demo', label: 'Underwater Demolition Charges', content: 'Used in construction or military operations; large shock waves.' },
            { id: 'asw-weapons', label: 'Anti‑Submarine Rockets (ASW weapons)', content: 'Explosive warheads designed to detonate near submarines; intense sound pressure.' }
          ]
        }
      ]
    }
  ]
};
