export type getAllJourneysResponse = {
  number: string;
  from: string;
  to: string;
  price: number;
  trainNo: number;
  startTime: string;
  endTime: string;
}[];
export type getAllJourneysRequestQuery = {
  from?: string;
  to?: string;
  start?: number;
};
