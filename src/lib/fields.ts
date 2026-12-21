import { partnershipSectors, type Category } from './content';
export type Field = {
  key: string;
  label: string;
  kind?: 'number' | 'select' | 'checkbox';
  options?: readonly string[];
  hint?: string;
  max?: number;
  integer?: boolean;
  allowZero?: boolean;
};
export const fields: Record<Category, Field[]> = {
  fleet: [
    { key: 'fleetSize', label: 'Fleet size', kind: 'number', integer: true },
    { key: 'vehicleTypes', label: 'Vehicle types' },
    { key: 'mainRoutes', label: 'Main routes' },
    { key: 'depot', label: 'Depot or proposed site' },
    {
      key: 'dailyMovements',
      label: 'Daily movements',
      kind: 'number',
      integer: true,
    },
    { key: 'refuellingWindows', label: 'Refuelling windows' },
    { key: 'currentFuel', label: 'Current fuel' },
    { key: 'consumption', label: 'Current consumption', kind: 'number' },
    {
      key: 'consumptionUnit',
      label: 'Consumption unit',
      kind: 'select',
      options: [
        'litres/day',
        'litres/month',
        'kg/day',
        'kg/month',
        'm³/day',
        'm³/month',
      ],
    },
  ],
  estate: [
    { key: 'estateName', label: 'Estate name' },
    {
      key: 'occupiedHomes',
      label: 'Occupied homes',
      kind: 'number',
      integer: true,
      allowZero: true,
    },
    { key: 'location', label: 'Estate location' },
    {
      key: 'developmentStage',
      label: 'Development stage',
      kind: 'select',
      options: ['Planning', 'Under construction', 'Occupied', 'Mixed stages'],
    },
    { key: 'applicantRole', label: 'Your role' },
    {
      key: 'estateUnits',
      label: 'Total homes',
      kind: 'number',
      integer: true,
    },
    {
      key: 'coverage',
      label: 'Power needed for',
      kind: 'select',
      options: ['Shared services', 'Homes', 'Both'],
    },
    { key: 'currentPower', label: 'Current power sources' },
    {
      key: 'monthlyKwh',
      label: 'Monthly energy (kWh)',
      kind: 'number',
      hint: 'Energy consumed over a month, if known.',
    },
    {
      key: 'peakKw',
      label: 'Peak power (kW)',
      kind: 'number',
      hint: 'Maximum demand at one time, if known.',
    },
    { key: 'hoursOfNeed', label: 'Hours of need' },
  ],
  'energy-partner': [
    {
      key: 'focus',
      label: 'Project focus',
      kind: 'select',
      options: ['Fleet', 'Estate', 'Both'],
    },
    { key: 'proposedRole', label: 'Your proposed role' },
    { key: 'siteLocation', label: 'Site location, if applicable' },
    { key: 'expertise', label: 'Equipment or expertise' },
    { key: 'proposal', label: 'Proposal' },
  ],
  aviation: [
    { key: 'departure', label: 'Departure city' },
    { key: 'destination', label: 'Destination city' },
    { key: 'preferredArrival', label: 'Preferred arrival time' },
    { key: 'flexibility', label: 'Travel flexibility' },
    {
      key: 'travelWindow',
      label: 'Travel window',
      hint: 'For example: 12–14 March, morning departure.',
    },
    {
      key: 'groupSize',
      label: 'Group size',
      kind: 'number',
      integer: true,
      max: 1000,
    },
    {
      key: 'returnPreference',
      label: 'Return preference',
      kind: 'select',
      options: ['One way', 'Return', 'Flexible'],
    },
    {
      key: 'sharingOptIn',
      label: 'I am open to considering a shared charter.',
      kind: 'checkbox',
      hint: 'Private by default. This does not authorise sharing your personal details or reserve a seat.',
    },
  ],
  paddy: [
    { key: 'location', label: 'Growing location' },
    { key: 'variety', label: 'Paddy variety' },
    { key: 'harvestMonth', label: 'Harvest month' },
    { key: 'tonnes', label: 'Quantity (tonnes)', kind: 'number' },
    {
      key: 'availability',
      label: 'Available or expected',
      kind: 'select',
      options: ['Available now', 'Expected harvest'],
    },
    { key: 'collectionPoints', label: 'Collection points' },
    { key: 'cooperative', label: 'Cooperative details' },
  ],
  'rice-buyer': [
    { key: 'buyerType', label: 'Buyer type' },
    { key: 'specifications', label: 'Rice specifications' },
    { key: 'bagSizes', label: 'Desired bag sizes (kg)' },
    { key: 'tonnes', label: 'Estimated tonnes', kind: 'number' },
    { key: 'frequency', label: 'Purchase frequency' },
    { key: 'destination', label: 'Delivery destination' },
    { key: 'receivingHours', label: 'Receiving hours' },
  ],
  institutional: [
    { key: 'institutionType', label: 'Institution type' },
    { key: 'specifications', label: 'Grain specifications' },
    { key: 'bagSizes', label: 'Bag sizes (kg)' },
    { key: 'frequency', label: 'Purchasing cycle' },
    { key: 'destination', label: 'Delivery destination' },
    { key: 'tonnes', label: 'Expected volume (tonnes)', kind: 'number' },
    { key: 'deliveryWindows', label: 'Delivery windows' },
    { key: 'requirements', label: 'Purchasing requirements' },
  ],
  partnership: [
    {
      key: 'sector',
      label: 'Relevant sector',
      kind: 'select',
      options: partnershipSectors,
    },
    { key: 'location', label: 'Project location' },
    { key: 'stage', label: 'Project stage' },
    { key: 'targetCustomers', label: 'Target customers' },
    { key: 'resources', label: 'Resources you bring' },
    { key: 'support', label: 'Role or support requested from Purple Spider' },
  ],
  general: [
    { key: 'subject', label: 'Subject' },
    { key: 'existingReference', label: 'Existing enquiry reference' },
  ],
};
