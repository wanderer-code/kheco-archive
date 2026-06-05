export interface ContentRecord {
  name: string;
  position: string;
  date: string;
  title: string;
  overtitle: string;
  lead: string;
  link: string;
}

export interface RawJsonlRow {
  name: string;
  position: string;
  date: string;
  title: string;
  rootitr: string; // Mapping to overtitle
  lead: string;
  link: string;
}
