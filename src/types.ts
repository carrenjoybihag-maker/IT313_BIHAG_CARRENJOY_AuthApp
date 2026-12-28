export type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
};

export type SavedEventRow = {
  id: number;
  user_id: string;
  event_id: string;
  created_at: string;
};
