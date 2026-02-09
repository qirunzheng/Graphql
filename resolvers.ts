import { db } from "./data";

export interface WeatherInterface {
  zip: string;
  weather: string;
  tempC: string;
  tempF: string;
  friends: string[];
  note?: string | null;
}

export const resolvers = {
  Query: {
    weather: async (_: any, param: { zip?: string }) => {
      if (!param?.zip) {
        return db;
      }
      return db.filter((item) => item.zip === param.zip);
    },
  },

  Mutation: {
    weather: async (_: any, param: { data: WeatherInterface }) => {
      return db.filter((item) => item.zip === param.data.zip);
    },
  },
};
