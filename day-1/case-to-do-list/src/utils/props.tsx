import type { dataArray } from "./type";

export interface itemProps {
  todo: dataArray;
  onToggle: (id: number) => void;
  switchy: boolean;
}
