/**
 * iOcus Rise — Official Product Catalog & Studio Data
 *
 * HOW TO ADD A NEW PACK:
 * 1. Place optimized images in `public/assets/products/<your-pack-slug>/`:
 *    - `thumb.webp` (square 1:1 thumbnail for catalog cards)
 *    - `01.webp`, `02.webp`, ... (widescreen gallery screenshots for detail modal)
 * 2. Append a new `ProductAsset` object to `PRODUCTS` below with:
 *    - `title`, `category`, `engines`, `thumbUrl`, `imageUrl`, `gallery`, `specs`, `highlights`
 *    - `stores`: include only the marketplaces where the pack is available (`fab`, `unity`, `gumroad`, `freeSample`).
 *      UI buttons on cards and in the detail modal adjust automatically.
 */

export type AssetCategory =
  | 'All'
  | '3D Props'
  | 'Materials'
  | 'Decals'
  | 'Lighting'
  | '2D & UI';

export type EngineFilter = 'All' | 'Unreal Engine 4-5' | 'Unity';

export interface StoreLinks {
  fab?: string;
  unity?: string;
  gumroad?: string;
  freeSample?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductAsset {
  id: string;
  index: string;
  title: string;
  category: Exclude<AssetCategory, 'All'>;
  licenseNote: string;
  summary: string;
  description: string;
  thumbUrl: string;
  imageUrl: string;
  gallery: string[];
  engines: string[];
  formatLine: string;
  specs: ProductSpec[];
  highlights: string[];
  stores: StoreLinks;
}

export interface StudioArtist {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string;
  artstationHandle: string;
  artstationUrl: string;
}

function galleryPaths(slug: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, i) => `./assets/products/${slug}/${String(i + 1).padStart(2, '0')}.webp`
  );
}

export const ASSET_CATEGORIES: AssetCategory[] = [
  'All',
  '3D Props',
  'Materials',
  'Decals',
  'Lighting',
  '2D & UI',
];

export const ENGINE_FILTERS: EngineFilter[] = ['All', 'Unreal Engine 4-5', 'Unity'];

export const OFFICIAL_STORES = {
  fab: {
    name: 'Fab',
    fullName: 'Fab by Epic Games',
    url: 'https://www.fab.com/sellers/iOcus%20Rise',
    summary:
      'Complete iOcus Rise catalog for Unreal Engine 4-5, modular sci-fi environments, PBR texture libraries, and 2D game packs.',
  },
  unity: {
    name: 'Unity Asset Store',
    fullName: 'Unity Asset Store',
    url: 'https://assetstore.unity.com/publishers/28101',
    summary:
      'Official Unity publisher profile featuring ready-to-drop prefabs, clean/weathered PBR materials, and calibrated HDR studio packs.',
  },
  gumroad: {
    name: 'Gumroad',
    fullName: 'Gumroad Direct Store',
    url: 'https://eduroam.gumroad.com/',
    summary:
      'Direct digital downloads, multi-engine source files, raw texture libraries, and free evaluation sample packs.',
  },
} as const;

export const STUDIO_ARTISTS: StudioArtist[] = [
  {
    id: 'eduardo-roa',
    name: 'Eduardo Roa',
    role: '3D Environment & Computer Graphics Artist',
    bio: "M.Sc. in Computer Science and Bachelor's in Mathematics, with a strong passion for Computer Graphics (CG). I'm an enthusiastic student of CG, which has allowed me to become an expert in both its theoretical and artistic aspects.",
    specialties: 'Computer Graphics · Hard-Surface & PBR · UE4-5 & Unity',
    artstationHandle: 'artstation.com/eduroam',
    artstationUrl: 'https://www.artstation.com/eduroam',
  },
  {
    id: 'arquimedes-gonzalez',
    name: 'Arquimedes Gonzalez',
    role: '3D Artist, Technical Artist & Art Director',
    bio: 'Mathematician and technical-creative professional with over 10 years’ experience in the 3D sector and art direction. My speciality lies at the intersection of analytical logic, coding and real-time environments.',
    specialties: 'Art Direction · Technical Art · Real-Time Environments',
    artstationHandle: 'artstation.com/saintark',
    artstationUrl: 'https://www.artstation.com/saintark',
  },
];

export const PRODUCTS: ProductAsset[] = [
  {
    id: 'scifi-doors-vol-2',
    index: '01',
    title: 'Sci-Fi Doors Pack Vol. 2',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Modular animated industrial airlocks and armored bulkhead doors with clean and weathered 4K PBR materials for Unreal Engine 4-5 and Unity.',
    description:
      'Engineered for sci-fi corridors, orbital stations, and tactical facilities. Each door assembly includes separated moving leaves and frames aligned to standard metric grids, clean and industrial-wear PBR texture variants, customizable emissive status indicators, and a free downloadable sample on Gumroad.',
    thumbUrl: './assets/products/scifi-doors-vol-2/thumb.webp',
    imageUrl: './assets/products/scifi-doors-vol-2/01.webp',
    gallery: galleryPaths('scifi-doors-vol-2', 8),
    engines: ['Unreal Engine 4-5', 'Unity', 'FBX'],
    formatLine: '4K PBR · Modular Bulkheads · UE4-5 & Unity',
    specs: [
      { label: 'Texture Resolution', value: '4096 × 4096 PBR' },
      { label: 'Material States', value: 'Clean & Weathered' },
      { label: 'Mesh Architecture', value: 'Separated Frame & Leaves' },
      { label: 'Evaluation', value: 'Free Sample Available' },
    ],
    highlights: [
      'Multiple bulkhead silhouettes from compact corridor hatches to wide hangar blast doors',
      'Separated moving door parts with exact pivots ready for Blueprint or C# animation',
      'Consistent texel density and metric framing compatible with Sci-Fi Doors Vol. 1',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/35980402-48d1-4eba-b4ba-19547713c92e',
      unity: 'https://assetstore.unity.com/packages/3d/props/interior/scifi-doors-pack-vol2-202127',
      gumroad: 'https://eduroam.gumroad.com/l/aaDbxZ',
      freeSample: 'https://eduroam.gumroad.com/l/TEFPB',
    },
  },
  {
    id: 'control-panel-assets',
    index: '02',
    title: 'Control Panel Assets Pack',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Comprehensive modular kit of sci-fi switches, levers, gauges, rotary dials, and command bridge consoles built for interactive cockpits and terminals.',
    description:
      'Assemble custom spacecraft cockpits, reactor control rooms, and industrial machinery interfaces from dozens of modular tactile components. Individual levers, safety toggles, push buttons, faders, and illuminated readouts feature clean pivots for real-time VR or first-person interaction.',
    thumbUrl: './assets/products/control-panel-assets/thumb.webp',
    imageUrl: './assets/products/control-panel-assets/01.webp',
    gallery: galleryPaths('control-panel-assets', 8),
    engines: ['Unreal Engine 4-5'],
    formatLine: 'Modular Controls · Interactive Pivots · UE4-5',
    specs: [
      { label: 'Component Types', value: 'Switches, Levers & Consoles' },
      { label: 'Material Workflow', value: 'Calibrated Metallic PBR' },
      { label: 'Interaction Ready', value: 'Articulated Sub-Mesh Pivots' },
      { label: 'Target Engine', value: 'Unreal Engine 4-5 (Fab)' },
    ],
    highlights: [
      'Granular kitbash library of buttons, guarded toggles, throttles, dials, and power cells',
      'Pre-assembled command desk and cockpit dashboard layouts included for rapid set dressing',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/d74f0ee2-286e-4749-ad83-00155eba74db',
    },
  },
  {
    id: 'turret-cobra-scifi',
    index: '03',
    title: 'Turret Cobra Sci-Fi Pack',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Heavy armored Cobra defense turret featuring modular rocket pods, rotary cannon mounts, articulated stabilizer legs, and tactical color schemes.',
    description:
      'Designed for sci-fi base defense, mech hangars, and tactical shooters. The Cobra turret ships with separated turret base, yaw/pitch housing, missile launchers, and weapon barrels alongside multiple military paint liveries including navy, crimson, tactical white-teal, and gunmetal.',
    thumbUrl: './assets/products/turret-cobra-scifi/thumb.webp',
    imageUrl: './assets/products/turret-cobra-scifi/01.webp',
    gallery: galleryPaths('turret-cobra-scifi', 4),
    engines: ['Unreal Engine 4-5'],
    formatLine: '4K PBR · Modular Weapon Mounts · UE4-5',
    specs: [
      { label: 'Weapon Loadouts', value: 'Cannon & Dual Missile Pods' },
      { label: 'Color Liveries', value: '4 Tactical Material Skins' },
      { label: 'Rigging / Pivots', value: 'Yaw, Pitch & Leg Assembly' },
      { label: 'Target Engine', value: 'Unreal Engine 4-5 (Fab)' },
    ],
    highlights: [
      'Clean mechanical separation for 360° turret rotation, barrel elevation, and pod swapping',
      'High-detail hard-surface armor plating with subtle edge wear and warning stencils',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/2d9a2760-9857-4579-8d5a-960b62ed374f',
    },
  },
  {
    id: 'modular-industrial-pipes-01',
    index: '04',
    title: 'Modular Industrial Pipes Pack 01',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Snap-together industrial piping kit with flanged conduits, elbows, manifolds, shutoff valves, and painted or weathered steel PBR finishes.',
    description:
      'Detail refineries, underground utility tunnels, cargo holds, and factory interiors with grid-aligned pipe segments. Includes straight runs, 90-degree bends, T-junctions, wall brackets, pressure valves, and directional flow decals in clean coated and corroded metal variants.',
    thumbUrl: './assets/products/modular-industrial-pipes-01/thumb.webp',
    imageUrl: './assets/products/modular-industrial-pipes-01/01.webp',
    gallery: galleryPaths('modular-industrial-pipes-01', 7),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: 'Grid-Aligned Kit · Clean & Rusted PBR · UE4-5 & Unity',
    specs: [
      { label: 'Kit Modules', value: 'Pipes, Valves, Flanges & Mounts' },
      { label: 'Surface Variants', value: 'Painted, Raw & Corroded' },
      { label: 'Grid Alignment', value: 'Metric Snap Pivots' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'Seamless flange connections across straight conduits, manifolds, and multi-pipe racks',
      'Includes industrial warning placards and directional compressed-air pipe markings',
      'Optimized game geometry with clean UV layouts and multi-material skin options',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/d2484bd3-ce5a-4e8c-a372-375db565a751',
      unity: 'https://assetstore.unity.com/packages/3d/props/modular-industrial-pipes-pack-295003',
    },
  },
  {
    id: 'power-energy-scifi',
    index: '05',
    title: 'Power Energy Sci-Fi Pack',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'High-detail sci-fi reactor cores, plasma containment pylons, and portable energy capsules with customizable emissive glow shaders.',
    description:
      'Build memorable objective rooms, engineering decks, and power stations with hero-grade energy generators and containment cells. Features central multi-pylon reactor assemblies, vertical plasma coils, and armored transportable energy canisters.',
    thumbUrl: './assets/products/power-energy-scifi/thumb.webp',
    imageUrl: './assets/products/power-energy-scifi/01.webp',
    gallery: galleryPaths('power-energy-scifi', 5),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: '4K PBR · Emissive Plasma Cores · UE4-5 & Unity',
    specs: [
      { label: 'Asset Classes', value: 'Reactors, Pylons & Capsules' },
      { label: 'Shader Features', value: 'Emissive Core & Glass' },
      { label: 'Texture Workflow', value: '2K / 4K Metallic Roughness' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'Hero 4-pylon energy generator centerpiece paired with standalone power cells and capsules',
      'Tunable emissive intensity and core hue for active, overloaded, or depleted states',
      'Crisp hard-surface bevels and industrial stencil nomenclature for close-up camera shots',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/4aeabdb1-a3e1-49fe-aa62-87dacc6ca8d4',
      unity: 'https://assetstore.unity.com/packages/3d/props/power-energy-sci-fi-pack-267367',
    },
  },
  {
    id: 'scifi-doors-vol-1',
    index: '06',
    title: 'Sci-Fi Doors Pack Vol. 1',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Foundational collection of game-ready sliding sci-fi doors and armored corridor frames with clean/dirty 4K PBR variants and exact pivots.',
    description:
      'Designed for fast greybox-to-final corridor production. Every door unit features clean game topology, custom collision meshes, separated left/right sliding leaves, recessed accent lighting, and clean plus weathered industrial PBR texture sets.',
    thumbUrl: './assets/products/scifi-doors-vol-1/thumb.webp',
    imageUrl: './assets/products/scifi-doors-vol-1/01.webp',
    gallery: galleryPaths('scifi-doors-vol-1', 4),
    engines: ['Unreal Engine 4-5', 'Unity', 'FBX'],
    formatLine: '4K PBR · Sliding Leaves · UE4-5 & Unity',
    specs: [
      { label: 'Texture Resolution', value: '4096 × 4096 PBR' },
      { label: 'Collision', value: 'Custom Hulls Included' },
      { label: 'Material Variants', value: 'Clean & Industrial Wear' },
      { label: 'Evaluation', value: 'Free Sample Available' },
    ],
    highlights: [
      'Separated door frames and sliding panels engineered for effortless gameplay scripting',
      'Neutral metallic and cyan-accented sci-fi styling adaptable to any station theme',
      'Direct downloads on Fab, Unity Asset Store, and Gumroad plus a free sample mesh',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/116e3b64-0b2d-4292-ae61-bbc709992783',
      unity: 'https://assetstore.unity.com/packages/3d/environments/sci-fi/scifi-doors-pack-vol1-86425',
      gumroad: 'https://eduroam.gumroad.com/l/pKSgW',
      freeSample: 'https://eduroam.gumroad.com/l/Bqqnx',
    },
  },
  {
    id: 'scifi-decals-vol-1',
    index: '07',
    title: 'Sci-Fi Decals Pack Vol. 1',
    category: 'Decals',
    licenseNote: 'Standard & Studio License',
    summary:
      'Extensive library of 450+ modular sci-fi stencils, floor markings, vents, and hull decals with RGB tint masks and dedicated roughness maps.',
    description:
      'Add instant industrial storytelling to corridors, landing pads, machinery, and spacecraft hulls with zero geometry overhead. Equipped with RGB color masks and roughness channels using DBuffer Translucent shaders for real-time recoloring in Unreal Engine.',
    thumbUrl: './assets/products/scifi-decals-vol-1/thumb.webp',
    imageUrl: './assets/products/scifi-decals-vol-1/01.webp',
    gallery: galleryPaths('scifi-decals-vol-1', 4),
    engines: ['Unreal Engine 4-5', 'PNG / TGA'],
    formatLine: '450+ Decals · RGB Masks · DBuffer Ready',
    specs: [
      { label: 'Library Volume', value: '450+ Decal Assets' },
      { label: 'Mask Pipeline', value: 'RGB Tint + Roughness' },
      { label: 'Shader Setup', value: 'DBuffer Translucent' },
      { label: 'Source Textures', value: '2K / 4K Lossless Maps' },
    ],
    highlights: [
      'Covers hazard stripes, circular floor pads, access hatches, vents, and sci-fi typography',
      'Master decal material exposes instant color tinting, opacity, and surface roughness',
      'Available as a native Unreal project on Fab and universal texture pack on Gumroad',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/637baa06-6a3b-44b3-883b-586417f43092',
      gumroad: 'https://eduroam.gumroad.com/l/knata',
    },
  },
  {
    id: 'hdr-lights-studio',
    index: '08',
    title: 'HDR Lights Studio Pack',
    category: 'Lighting',
    licenseNote: 'Standard & Studio License',
    summary:
      'Calibrated 32-bit studio HDRI lighting maps engineered for crisp specular reflections, Sky Light look-dev, and portfolio asset presentation.',
    description:
      'Crafted for 3D artists, technical look-dev scenes, and product visualizers requiring controlled softbox falloff and clean rim reflections. Drop directly into Unreal Engine Sky Lights, Unity HDRP/URP volumes, or Blender Cycles for gallery-grade lighting.',
    thumbUrl: './assets/products/hdr-lights-studio/thumb.webp',
    imageUrl: './assets/products/hdr-lights-studio/01.webp',
    gallery: galleryPaths('hdr-lights-studio', 4),
    engines: ['Unreal Engine 4-5', 'Unity', 'HDR / EXR'],
    formatLine: '32-bit HDR · Sky Light & Look-Dev · UE4-5 & Unity',
    specs: [
      { label: 'Dynamic Range', value: '32-bit Unclamped HDR' },
      { label: 'Projection', value: 'Equirectangular Panoramas' },
      { label: 'Compatibility', value: 'UE4-5 · Unity · Blender' },
      { label: 'Evaluation', value: 'Free Samples Available' },
    ],
    highlights: [
      'Balanced studio softboxes, dual-rim setups, and warm/cool contrast lighting rigs',
      'Accurate specular highlights across chrome, dielectric, and skin shader balls',
      'Includes downloadable free HDR studio samples on Gumroad to test in your scene',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/6122c372-f94c-416b-8e23-d00d1cf729bc',
      unity: 'https://assetstore.unity.com/packages/2d/textures-materials/hdr-lights-studio-pack-277026',
      gumroad: 'https://eduroam.gumroad.com/l/reqis',
      freeSample: 'https://eduroam.gumroad.com/l/tcfnr',
    },
  },
  {
    id: 'scifi-props-vol-1',
    index: '09',
    title: 'Sci-Fi Props Pack Vol. 1',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Cargo crates, pressurized canisters, transport carts, and modular storage containers with multiple faction color schemes for sci-fi interiors.',
    description:
      'Populate hangar bays, cargo corridors, research labs, and supply depots with versatile hard-surface decoration props. Includes reinforced storage cubes, oblong equipment cases, cylindrical fuel drums, and wheeled utility trolleys with rich PBR material variations.',
    thumbUrl: './assets/products/scifi-props-vol-1/thumb.webp',
    imageUrl: './assets/products/scifi-props-vol-1/01.webp',
    gallery: galleryPaths('scifi-props-vol-1', 6),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: '2K / 4K PBR · Multi-Color Skins · UE4-5 & Unity',
    specs: [
      { label: 'Prop Categories', value: 'Crates, Cases, Drums & Carts' },
      { label: 'Material Variations', value: 'Multi-Color PBR Presets' },
      { label: 'Topology', value: 'Optimized Game Meshes' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'Dozens of color-coded cargo containers and supply canisters for instant visual variety',
      'Clean metallic/roughness response under real-time baked and dynamic GI lighting',
      'Ideal companion set dressing pack for Sci-Fi Doors Vol. 1 & Vol. 2 corridors',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/01ee517a-7422-4814-8cdf-2f7016a319d0',
      unity: 'https://assetstore.unity.com/packages/3d/props/interior/sci-fi-decoration-prop-pack-vol-1-88753',
    },
  },
  {
    id: 'antenna-scifi',
    index: '10',
    title: 'Antenna Sci-Fi',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'Articulated sci-fi communications dish and telemetry array prop featuring separated base/rotor pivots and four distinct PBR material skins.',
    description:
      'Equip outpost rooftops, radar installations, and starship exteriors with a detailed multi-vane sci-fi transmitter dish. Built with separated pedestal and dish assemblies so the array can track targets or rotate smoothly in gameplay.',
    thumbUrl: './assets/products/antenna-scifi/thumb.webp',
    imageUrl: './assets/products/antenna-scifi/01.webp',
    gallery: galleryPaths('antenna-scifi', 4),
    engines: ['Unreal Engine 4-5', 'Unity', 'FBX'],
    formatLine: '4K PBR · 4 Material Skins · UE4-5 & Unity',
    specs: [
      { label: 'Texture Resolution', value: '4096 × 4096 PBR' },
      { label: 'Material Presets', value: 'Cyan, Bronze, Green & Steel' },
      { label: 'Articulation', value: 'Separated Base & Dish' },
      { label: 'Marketplaces', value: 'Fab · Unity · Gumroad' },
    ],
    highlights: [
      'Four calibrated PBR colorways ranging from clean cyan tech to weathered bronze/green',
      'Ready for rotation and elevation animation in Unreal Blueprints or Unity C#',
      'Available across Fab, Unity Asset Store, and Gumroad direct download',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/1372c3f2-f265-4bef-a642-1f15e24b44a8',
      unity: 'https://assetstore.unity.com/packages/3d/props/antenna-sci-fi-122901',
      gumroad: 'https://eduroam.gumroad.com/l/ELxeT',
    },
  },
  {
    id: 'metal-barrels-pack',
    index: '11',
    title: 'Metal Barrels Pack',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      '64 industrial steel drum variations spanning factory-new painted barrels, hazard-striped containers, dented hulls, and heavy rust corrosion.',
    description:
      'From pristine industrial warehouses to post-apocalyptic wastelands, this pack covers every wear stage of standard metal drums. Optimized texture atlases and LOD chains keep draw calls minimal even across dense cargo yards.',
    thumbUrl: './assets/products/metal-barrels-pack/thumb.webp',
    imageUrl: './assets/products/metal-barrels-pack/01.webp',
    gallery: galleryPaths('metal-barrels-pack', 4),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: '64 Variants · 2K / 4K Atlases · Clean to Rusted LODs',
    specs: [
      { label: 'Total Variations', value: '64 Barrel Assets' },
      { label: 'Atlas Resolution', value: '2K / 4K PBR Atlases' },
      { label: 'Condition Range', value: 'New, Painted, Worn & Rusted' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'Complete spectrum from bright industrial color-coded drums to heavily oxidized scrap',
      'Atlas-packed UV architecture minimizes material draw calls in large environments',
      'Ready-to-place prefabs and Blueprints for Unreal Engine 4-5 and Unity',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/f541e688-5007-4198-926b-f8b815c08b28',
      unity: 'https://assetstore.unity.com/packages/3d/props/metal-barrel-package-268788',
    },
  },
  {
    id: 'trunk-photoscanned-vol-1',
    index: '12',
    title: 'Trunk Photoscanned Vol. 1',
    category: '3D Props',
    licenseNote: 'Standard & Studio License',
    summary:
      'High-fidelity photogrammetry tree stumps and weathered forest trunks capturing authentic bark micro-relief, cut wood grain, and natural moss.',
    description:
      'Captured from real-world woodland specimens and cleaned up for real-time rendering. Delivers grounded organic realism for biomes, forest trails, survival environments, and Unreal Engine 4-5 or Unity nature scenes.',
    thumbUrl: './assets/products/trunk-photoscanned-vol-1/thumb.webp',
    imageUrl: './assets/products/trunk-photoscanned-vol-1/01.webp',
    gallery: galleryPaths('trunk-photoscanned-vol-1', 4),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: 'Photogrammetry · 2K / 4K Bark PBR · UE4-5 & Unity',
    specs: [
      { label: 'Capture Method', value: '3D Photogrammetry Scan' },
      { label: 'PBR Channels', value: 'Albedo, Normal, Rough & AO' },
      { label: 'Biome Fit', value: 'Temperate & Woodland Floors' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'True-to-life wood rings, splintered bark crevices, and organic ground transition detail',
      'Delighted albedo maps respond naturally to dynamic time-of-day lighting',
      'Game-ready topology optimized for dense scatter and close-up first-person views',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/e3a3718c-2916-4e00-b517-4c2b681ce9ec',
      unity: 'https://assetstore.unity.com/packages/3d/vegetation/trunk-photoscanned-v1-321638',
    },
  },
  {
    id: '100-ground-textures-pbr',
    index: '13',
    title: '100 Ground Textures and PBR Material',
    category: 'Materials',
    licenseNote: 'Standard & Studio License',
    summary:
      '100 seamless PBR terrain and ground surfaces covering cracked arid earth, desert rock, gravel, cobble, mud, and rocky soil for Unreal Engine.',
    description:
      'Build expansive landscapes and exterior biomes with 100 cohesive, tileable ground materials. Each surface includes full physically based maps including normal, roughness, ambient occlusion, and displacement/height data for crisp relief.',
    thumbUrl: './assets/products/100-ground-textures-pbr/thumb.webp',
    imageUrl: './assets/products/100-ground-textures-pbr/01.webp',
    gallery: galleryPaths('100-ground-textures-pbr', 3),
    engines: ['Unreal Engine 4-5'],
    formatLine: '100 Seamless Surfaces · Full PBR Maps · UE4-5',
    specs: [
      { label: 'Material Count', value: '100 Ground Materials' },
      { label: 'Tiling', value: '100% Seamless' },
      { label: 'Map Channels', value: 'Base, Normal, Rough, AO, Height' },
      { label: 'Target Engine', value: 'Unreal Engine 4-5 (Fab)' },
    ],
    highlights: [
      'Wide natural variety from sun-baked cracked clay to rough cliffside scree and river stone',
      'Consistent albedo calibration across all 100 surfaces for clean landscape layer blending',
      'Ready-to-assign Unreal material instances for rapid terrain painting',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/c63de5b9-0659-481c-a269-5235003898b9',
    },
  },
  {
    id: '300-noise-pattern-textures',
    index: '14',
    title: '300 Noise and Pattern Textures',
    category: 'Materials',
    licenseNote: 'Standard & Studio License',
    summary:
      '300 seamless procedural noise, Voronoi, cellular, grunge, and geometric pattern maps built for VFX shaders, material masking, and height blending.',
    description:
      'An essential technical artist toolkit of 300 tileable grayscale masks and procedural patterns. Use them to drive shader dissolve effects, world-space roughness breakup, terrain height lerps, plasma VFX, and Substance / Material Editor graphs.',
    thumbUrl: './assets/products/300-noise-pattern-textures/thumb.webp',
    imageUrl: './assets/products/300-noise-pattern-textures/01.webp',
    gallery: galleryPaths('300-noise-pattern-textures', 3),
    engines: ['Unreal Engine 4-5', 'Unity', 'PNG'],
    formatLine: '300 Tileable Masks · VFX & Shader Ready · UE4-5 & Unity',
    specs: [
      { label: 'Texture Count', value: '300 Seamless Maps' },
      { label: 'Primary Use', value: 'VFX, Shader Masks & Height' },
      { label: 'Compatibility', value: 'UE4-5 · Unity · Any DCC' },
      { label: 'Evaluation', value: 'Free Example Available' },
    ],
    highlights: [
      'Organized across organic cellular noise, rocky breakup, swirls, and geometric patterns',
      'Seamless tiling verified for scrolling UV VFX shaders and world-aligned macro masks',
      'Free example pack available on Gumroad before purchasing the full 300-map library',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/46806317-46a0-4b16-9797-0676f16173a8',
      unity: 'https://assetstore.unity.com/packages/2d/textures-materials/300-noise-and-pattern-textures-344120',
      gumroad: 'https://eduroam.gumroad.com/l/oQkDC',
      freeSample: 'https://eduroam.gumroad.com/l/GngTO',
    },
  },
  {
    id: '30-sewer-hq-textures',
    index: '15',
    title: '30 Sewer HQ Textures',
    category: 'Materials',
    licenseNote: 'Standard & Studio License',
    summary:
      '30 high-resolution cast-iron manhole covers, storm grates, and urban street utility PBR textures for city streets and industrial environments.',
    description:
      'Add authentic street-level detail to urban roads, alleyways, and industrial courtyards. Features 30 distinct circular and square cast-iron utility covers and drainage grates with crisp metallic, normal, and roughness relief.',
    thumbUrl: './assets/products/30-sewer-hq-textures/thumb.webp',
    imageUrl: './assets/products/30-sewer-hq-textures/01.webp',
    gallery: galleryPaths('30-sewer-hq-textures', 2),
    engines: ['Unreal Engine 4-5', 'Unity'],
    formatLine: '30 Urban Utility PBR Maps · UE4-5 & Unity',
    specs: [
      { label: 'Texture Sets', value: '30 Distinct Designs' },
      { label: 'Shapes Included', value: 'Circular & Square Grates' },
      { label: 'PBR Maps', value: 'Albedo, Normal, Metal & Rough' },
      { label: 'Engine Support', value: 'Unreal Engine 4-5 & Unity' },
    ],
    highlights: [
      'Intricate foundry-cast geometric reliefs, drainage slots, and weathered iron patina',
      'Ready for street decal projection or low-poly urban utility meshes',
      'Available for both Unreal Engine 4-5 on Fab and Unity Asset Store',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/e510248c-e597-4718-b32c-75479ec30b20',
      unity: 'https://assetstore.unity.com/packages/2d/textures-materials/30-sewer-hq-textures-86628',
    },
  },
  {
    id: 'scifi-avatars-megapack',
    index: '16',
    title: 'Sci-Fi Avatars Megapack',
    category: '2D & UI',
    licenseNote: 'Standard & Studio License',
    summary:
      'Complete 56-character collection of high-resolution sci-fi portrait avatars spanning pilots, cyborgs, alien species, and tactical commanders.',
    description:
      'Equip strategy games, space RPGs, squad rosters, and dialogue HUDs with 56 distinct painted character portraits. Combines a diverse cast of human officers, cybernetic operatives, synthetic androids, and extraterrestrial factions in a cohesive illustrative style.',
    thumbUrl: './assets/products/scifi-avatars-megapack/thumb.webp',
    imageUrl: './assets/products/scifi-avatars-megapack/01.webp',
    gallery: galleryPaths('scifi-avatars-megapack', 1),
    engines: ['Unreal Engine 4-5'],
    formatLine: '56 Character Portraits · RPG & Strategy HUD UI',
    specs: [
      { label: 'Total Portraits', value: '56 Unique Characters' },
      { label: 'Archetypes', value: 'Humans, Cyborgs & Aliens' },
      { label: 'Use Cases', value: 'Dialogue, Squad & Profile UI' },
      { label: 'Target Store', value: 'Fab (Unreal Engine 4-5)' },
    ],
    highlights: [
      'Bundled megapack edition delivering maximum faction and character diversity',
      'High-contrast portrait framing remains legible from small HUD thumbnails to full bio cards',
      'Ready to drop directly into UMG widgets and dialogue trees',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/838eb1ee-4a26-4e8a-b5ac-3eb193f62c58',
    },
  },
  {
    id: 'scifi-avatars-vol-1',
    index: '17',
    title: 'Sci-Fi Characters Avatar Vol. 1',
    category: '2D & UI',
    licenseNote: 'Standard & Studio License',
    summary:
      'Volume 1 portrait pack featuring stylized sci-fi mercs, cyber-medics, starship pilots, and alien specialists for RPG and tactical game interfaces.',
    description:
      'Designed for sci-fi narrative games, turn-based tactics rosters, and multiplayer player profiles. Each character portrait features distinct silhouette traits, visor/implant details, and vibrant color accents for quick squad recognition.',
    thumbUrl: './assets/products/scifi-avatars-vol-1/thumb.webp',
    imageUrl: './assets/products/scifi-avatars-vol-1/01.webp',
    gallery: galleryPaths('scifi-avatars-vol-1', 2),
    engines: ['Unreal Engine 4-5'],
    formatLine: '2D Portrait Pack · Sci-Fi RPG & HUD Avatars',
    specs: [
      { label: 'Series', value: 'Volume 1 Collection' },
      { label: 'Art Style', value: 'Stylized Painted Sci-Fi' },
      { label: 'UI Integration', value: 'UMG & HUD Portrait Ready' },
      { label: 'Target Store', value: 'Fab (Unreal Engine 4-5)' },
    ],
    highlights: [
      'Expressive character designs spanning engineers, commanders, psionics, and alien scouts',
      'Consistent framing and lighting across every portrait for clean roster grids',
      'Pairs seamlessly with Sci-Fi Characters Avatar Vol. 2',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/bfd39bd7-7c47-4155-9230-cfd07d082259',
    },
  },
  {
    id: 'scifi-avatars-vol-2',
    index: '18',
    title: 'Sci-Fi Characters Avatar Vol. 2',
    category: '2D & UI',
    licenseNote: 'Standard & Studio License',
    summary:
      'Volume 2 expansion of sci-fi character portraits introducing new alien species, heavy mech pilots, covert operatives, and fleet officers.',
    description:
      'Expand your game world’s cast with a fresh roster of painted sci-fi character avatars. Ideal for NPC comms transmissions, faction leaders, crew management screens, and card/board game digital adaptations.',
    thumbUrl: './assets/products/scifi-avatars-vol-2/thumb.webp',
    imageUrl: './assets/products/scifi-avatars-vol-2/01.webp',
    gallery: galleryPaths('scifi-avatars-vol-2', 3),
    engines: ['Unreal Engine 4-5'],
    formatLine: '2D Portrait Pack · Faction & Crew HUD Avatars',
    specs: [
      { label: 'Series', value: 'Volume 2 Collection' },
      { label: 'Art Style', value: 'Stylized Painted Sci-Fi' },
      { label: 'UI Integration', value: 'UMG & Comms HUD Ready' },
      { label: 'Target Store', value: 'Fab (Unreal Engine 4-5)' },
    ],
    highlights: [
      'Distinctive anthropomorphic, cybernetic, and alien faction commanders',
      'Crisp linework and rich rim-lit shading optimized for dark sci-fi UI themes',
      'Matches the visual language of Volume 1 and the Sci-Fi Avatars Megapack',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/e8f45365-b13e-4617-a8c0-6da186cc30d7',
    },
  },
  {
    id: 'hand-drawn-food-icons',
    index: '19',
    title: 'Hand Drawn Food Icons',
    category: '2D & UI',
    licenseNote: 'Standard & Studio License',
    summary:
      'Vibrant collection of hand-illustrated 2D food, fruit, beverage, and culinary ingredient icons ready for RPG inventories and crafting menus.',
    description:
      'Populate survival crafting trees, tavern shops, farming sims, and RPG consumable slots with colorful hand-painted food icons. Covers fresh fruits, vegetables, roasted meats, pastries, cheeses, and bottled drinks with clean silhouettes.',
    thumbUrl: './assets/products/hand-drawn-food-icons/thumb.webp',
    imageUrl: './assets/products/hand-drawn-food-icons/01.webp',
    gallery: galleryPaths('hand-drawn-food-icons', 2),
    engines: ['Unreal Engine 4-5', 'PNG / 2D UI'],
    formatLine: 'Hand-Painted 2D Icons · Inventory & Crafting UI',
    specs: [
      { label: 'Asset Type', value: '2D Hand-Drawn UI Icons' },
      { label: 'Categories', value: 'Meals, Produce, Drinks & Sweets' },
      { label: 'Background', value: 'Isolated Clean Silhouettes' },
      { label: 'Marketplaces', value: 'Fab & Gumroad' },
    ],
    highlights: [
      'Richly shaded painterly icons remain readable even at compact 48px–64px inventory slot sizes',
      'Broad culinary variety covering raw ingredients, cooked dishes, desserts, and potions/drinks',
      'Available on Fab for Unreal Engine 4-5 and as universal PNG files on Gumroad',
    ],
    stores: {
      fab: 'https://www.fab.com/listings/0b82ceb2-dec7-47cf-9c93-d06fcc4edb28',
      gumroad: 'https://eduroam.gumroad.com/l/oYXUJL',
    },
  },
];
