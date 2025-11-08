export type CellData = {
  id: string;
  row: number;
  col: number;
  value: number | null;
  matched?: boolean;
  locked?: boolean;
   invalid?: boolean;
   highlight?: boolean;
};
