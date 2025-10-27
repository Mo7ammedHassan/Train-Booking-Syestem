import { ITrain } from "../../../../models/train.model";
import { IGetAllTrainsResponse } from "./get-all-trains.types";

export const map=(trains:IGetAllTrainsResponse)=>{
 
const trainMap=trains.map((train) => ({

    name: train.name,
    trainNo: train.trainNo,
    type: train.type,
    speed: train.speed,
  }));
  return trainMap;
}