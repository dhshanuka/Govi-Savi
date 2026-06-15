export interface RegionOption {
  value: string;
  label: string;
  province: string;
  districts: string[];
}

export const SRI_LANKA_REGIONS: RegionOption[] = [
  { value: 'Central', label: 'Central (Kandy, Nuwara Eliya)', province: 'Central', districts: ['Kandy', 'Matale', 'Nuwara Eliya'] },
  { value: 'Eastern', label: 'Eastern (Trincomalee, Batticaloa)', province: 'Eastern', districts: ['Trincomalee', 'Batticaloa', 'Ampara'] },
  { value: 'Northern', label: 'Northern (Jaffna, Vavuniya)', province: 'Northern', districts: ['Jaffna', 'Vavuniya', 'Mannar', 'Mullaitivu', 'Kilinochchi'] },
  { value: 'North Central', label: 'North Central (Anuradhapura)', province: 'North Central', districts: ['Anuradhapura', 'Polonnaruwa'] },
  { value: 'North Western', label: 'North Western (Kurunegala)', province: 'North Western', districts: ['Kurunegala', 'Puttalam'] },
  { value: 'Sabaragamuwa', label: 'Sabaragamuwa (Ratnapura)', province: 'Sabaragamuwa', districts: ['Ratnapura', 'Kegalle'] },
  { value: 'Southern', label: 'Southern (Galle, Matara)', province: 'Southern', districts: ['Galle', 'Matara', 'Hambantota'] },
  { value: 'Uva', label: 'Uva (Badulla, Moneragala)', province: 'Uva', districts: ['Badulla', 'Moneragala'] },
  { value: 'Western', label: 'Western (Colombo, Gampaha)', province: 'Western', districts: ['Colombo', 'Gampaha', 'Kalutara'] }
];
