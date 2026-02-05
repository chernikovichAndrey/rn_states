export interface State {
  state: string;
  population: number;
  counties: number;
  detail: string;
}

export interface StateDetails {
  county: string;
  population: number;
}

export interface StateResponse {
  data: State[];
}

export interface StateDetailsResponse {
  data: StateDetails[];
}
