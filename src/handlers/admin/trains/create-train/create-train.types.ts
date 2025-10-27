export type TrainResponse = {
  trainNo: number;
  name: string;
  speed: number;
  type: string;
  _id: string;
};

export type TrainRequest = {
  trainNo: number;
  name: string;
  speed: number;
  type: string;
};
