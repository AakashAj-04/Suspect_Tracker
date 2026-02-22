import { Movement } from "./movement.model";


export interface Suspect {
  id: number;
  name: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  movements: Movement[];
}