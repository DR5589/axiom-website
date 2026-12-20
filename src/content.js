export const ROUTE = [
  {
    who: 'Agency',
    title: 'The agency posts a solicitation',
    body: 'We read federal, state, and local postings every day for the product lines we carry.',
  },
  {
    who: 'Axiom',
    title: 'Axiom bids and wins',
    body: 'We write the bid, certify compliance, and sign the contract. Many of these awards are set aside for veteran-owned small businesses.',
  },
  {
    who: 'Axiom',
    title: 'Axiom sends a purchase order',
    body: 'A standard commercial PO at dealer pricing, carrying the agency ship-to address.',
  },
  {
    who: 'Manufacturer',
    maker: true,
    title: 'The manufacturer ships to the agency',
    body: 'Product goes from the factory or distributor dock to the receiving dock. We track it to delivery.',
  },
  {
    who: 'Axiom',
    title: 'Axiom invoices and pays',
    body: 'We handle government invoicing and collection, and pay the manufacturer on Net 30 terms.',
  },
]

export const LANES = [
  {
    title: 'IT and cybersecurity',
    body: 'Workstations, displays, servers, networking, and security platforms, sourced TAA-compliant through authorized federal distribution.',
    makers: 'Dell, Cisco, Palo Alto Networks, Fortinet, Splunk',
  },
  {
    title: 'Physical security',
    body: 'Cloud-managed cameras, access control, intercoms, and environmental sensors. Supply only, or with partner installation in the continental United States.',
    makers: 'Verkada, as an authorized partner',
  },
  {
    title: 'HVAC and air filtration',
    body: 'Pleated, box, bag, V-bank, and HEPA filters for commercial and institutional air handlers. MERV 7 to 16, ASHRAE 52.2 tested, UL 900 classified.',
    makers: 'Nordic Pure, AAF Flanders, Koch Filter',
  },
  {
    title: 'Water safety testing',
    body: 'Facility water safety and Legionella testing programs for healthcare and institutional sites: sampling, analysis, and reporting through CDC ELITE-certified, ISO 17025-accredited partner laboratories.',
    makers: 'Programs built to VHA Directive 1061, ASHRAE 188, and AAMI ST108',
  },
  {
    title: 'Safety and fall protection',
    body: 'Harnesses, lanyards, self-retracting lifelines, and anchor systems for facility maintenance and construction work.',
    makers: 'FC Safety (French Creek)',
  },
  {
    title: 'Medical equipment and supplies',
    body: 'Hospital equipment, medical carts and cabinets, AEDs, and healthcare consumables for VA, IHS, and state health systems.',
    makers: 'Authorized distributor channels',
  },
]

export const MAKERS = [
  { name: 'Dell', src: '/logos/dell.svg', tall: true, blurb: 'Workstations, servers, displays' },
  { name: 'Cisco', src: '/logos/cisco.svg', blurb: 'Networking, switches, security' },
  { name: 'Palo Alto Networks', src: '/logos/paloalto.svg', blurb: 'Next-generation firewalls, Panorama' },
  { name: 'Fortinet', src: '/logos/fortinet.svg', blurb: 'FortiGate firewalls, SD-WAN' },
  { name: 'Splunk', src: '/logos/splunk.svg', blurb: 'SIEM, log management, analytics' },
  { name: 'Verkada', blurb: 'Cameras, access control, intercoms, sensors' },
  { name: 'Nordic Pure', src: '/logos/nordicpure.png', color: true, blurb: 'Pleated panel filters, custom sizes, made in Tulsa, Oklahoma' },
  { name: 'AAF Flanders', src: '/logos/aaf.png', blurb: 'VariCel, PREpleat, bag and box filters' },
  { name: 'Koch Filter', blurb: 'Commercial pleated, bag, and carbon filters' },
  { name: 'FC Safety (French Creek)', src: '/logos/frenchcreek.png', wide: true, blurb: 'Harnesses, lanyards, lifelines, anchors' },
]

// Official marks of awarding agencies, shown unaltered above the customer list.
export const AGENCY_MARKS = [
  { name: 'Department of Veterans Affairs', src: '/logos/agencies/va.png' },
  { name: 'Federal Bureau of Investigation', src: '/logos/agencies/fbi.png' },
  { name: 'United States Navy', src: '/logos/agencies/navy.png' },
  { name: 'United States Coast Guard', src: '/logos/agencies/uscg.png' },
  { name: 'Illinois Department of Corrections', src: '/logos/agencies/idoc.png', wide: true },
]

export const CUSTOMERS = [
  ['Federal', ['Department of Veterans Affairs', 'Federal Bureau of Investigation', 'U.S. Navy, Naval Sea Systems Command', 'U.S. Coast Guard']],
  ['State', ['Illinois Department of Corrections']],
  ['Local and education', ['City of Houston Airport System', 'Avoyelles Parish School Board']],
  ['Cooperative', ['EPIC6 purchasing cooperative', 'Goodbuy purchasing cooperative']],
]

export const BUYING = [
  ['Set-asides', 'Eligible for SDVOSB and small business set-asides'],
  ['Sourcing', 'TAA-compliant, through the manufacturer or its authorized distribution'],
  ['Quotes', 'Returned in 24 to 48 hours'],
  ['Payment', 'Government purchase card, card, or Net 30'],
  ['Delivery', 'FOB destination in the continental United States, freight included'],
  ['Items', 'Brand-name and approved-equal sourcing'],
]

export const COMPANY = [
  ['Legal name', 'Axiom Group, Inc.'],
  ['UEI', 'XSVAANVXZGM1'],
  ['CAGE code', '181C2'],
  ['Headquarters', 'Chicago, Illinois'],
  ['Business type', 'Service-Disabled Veteran-Owned Small Business'],
  ['Registration', 'SAM.gov, active'],
]

export const CERTS = [
  ['SBA VetCert', 'Certified Service-Disabled Veteran-Owned Small Business'],
  ['Illinois Veterans Business Program', 'Certified SDVOSB, recognized by the City of Chicago and Cook County'],
  ['VA Vendor Acquisition Portal', 'Approved'],
  ['Cisco U.S. Federal Authorization', 'Active'],
  ['Splunk Partnerverse', 'Authorized to transact'],
  ['Dell Technologies Partner Program', 'Member'],
  ['Verkada', 'Authorized partner'],
]

export const FAQ = [
  ['Do you hold inventory?', 'No. Orders ship from you, or from your distributor, to the agency address on our purchase order.'],
  ['Who is our customer?', 'Axiom Group. You receive a standard purchase order from us, not from the government, and we pay you on Net 30 terms.'],
  ['Do we need to register with the government?', 'No. SAM registration, FAR clauses, certifications, government invoicing, and payment portals all sit with us.'],
  ['Is there a stocking requirement or a minimum order?', 'No. We ask for standard dealer pricing and nothing else up front.'],
  ['What do you need from us for a bid?', 'Dealer pricing, spec sheets for the lines we quote, and a letter of authorization when a solicitation requires one.'],
  ['Does this compete with our existing channel?', 'Much of what we bid is set aside for veteran-owned small businesses, which manufacturers and large distributors are not eligible to win. Those sales are new to your channel.'],
]

export const NAICS = {
  Distribution: [
    ['423430', 'Computer and Software Wholesalers'],
    ['423420', 'Office Equipment Wholesalers'],
    ['423690', 'Other Electronic Parts and Equipment Wholesalers'],
    ['423610', 'Electrical Apparatus and Wiring Wholesalers'],
    ['423450', 'Medical and Hospital Equipment Wholesalers'],
    ['424210', "Drugs and Druggists’ Sundries Wholesalers"],
    ['423730', 'Warm Air Heating and A/C Equipment Wholesalers'],
    ['423740', 'Refrigeration Equipment and Supplies Wholesalers'],
    ['423720', 'Plumbing and Heating Equipment Wholesalers'],
    ['423840', 'Industrial Supplies Wholesalers'],
    ['423830', 'Industrial Machinery and Equipment Wholesalers'],
    ['423810', 'Construction and Mining Machinery Wholesalers'],
    ['423820', 'Farm and Garden Machinery Wholesalers'],
    ['423860', 'Transportation Equipment and Supplies Wholesalers'],
    ['423120', 'Motor Vehicle Supplies and New Parts Wholesalers'],
    ['423710', 'Hardware Wholesalers'],
    ['423320', 'Brick, Stone and Construction Material Wholesalers'],
    ['423390', 'Other Construction Material Wholesalers'],
    ['423210', 'Furniture Wholesalers'],
    ['423220', 'Home Furnishing Wholesalers'],
    ['423440', 'Other Commercial Equipment Wholesalers'],
    ['423490', 'Other Professional Equipment Wholesalers'],
    ['423620', 'Household Appliances and Electronics Wholesalers'],
    ['423850', 'Service Establishment Equipment Wholesalers'],
    ['423910', 'Sporting and Recreational Goods Wholesalers'],
    ['423990', 'Other Durable Goods Wholesalers'],
    ['424120', 'Stationery and Office Supplies Wholesalers'],
    ['424130', 'Industrial and Personal Service Paper Wholesalers'],
    ['424690', 'Other Chemical and Allied Products Wholesalers'],
    ['424990', 'Other Nondurable Goods Wholesalers'],
    ['444230', 'Outdoor Power Equipment Retailers'],
    ['513210', 'Software Publishers'],
    ['484230', 'Specialized Freight Trucking, Long-Distance'],
  ],
  Services: [
    ['541380', 'Testing Laboratories and Services'],
    ['541620', 'Environmental Consulting Services'],
    ['541690', 'Other Scientific and Technical Consulting'],
    ['561621', 'Security Systems Services'],
    ['561210', 'Facilities Support Services'],
    ['238210', 'Electrical and Wiring Installation Contractors'],
  ],
}
