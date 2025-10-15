import axios from "axios";
import type { AxiosResponse } from "axios";

const baseURL: string = "http://localhost:9000/api";
// const baseURL2: string = "https://gfp6wzlori.execute-api.ap-south-1.amazonaws.com/dev";
// const baseURL: string = "https://6tj49pt8me.execute-api.ap-south-1.amazonaws.com/dev";
const baseURL2: string =
  "https://gfp6wzlori.execute-api.ap-south-1.amazonaws.com/dev";



// Generic types for request body (`T`) and response (`R`)
export const get = <R>(url: string): Promise<AxiosResponse<R>> => {
  return axios.get<R>(`${baseURL}${url}`);
};

export const post = <T, R>(url: string, obj: T, headers: object): Promise<AxiosResponse<R>> => {
  return axios.post<R>(`${baseURL}${url}`, obj, headers);
};

export const put = <T, R>(url: string, obj: T): Promise<AxiosResponse<R>> => {
  return axios.put<R>(`${baseURL}${url}`, obj);
};

export const deleteApi = <T, R>(
  url: string,
  obj?: T
): Promise<AxiosResponse<R>> => {
  return axios.delete<R>(`${baseURL}${url}`, { data: obj });
};

// API calls for baseURL2
export const get2 = <R>(url: string): Promise<AxiosResponse<R>> => {
  return axios.get<R>(`${baseURL2}${url}`);
};

export const post2 = <T, R>(url: string, obj: T): Promise<AxiosResponse<R>> => {
  return axios.post<R>(`${baseURL2}${url}`, obj);
};

export const put2 = <T, R>(url: string, obj: T): Promise<AxiosResponse<R>> => {
  return axios.put<R>(`${baseURL2}${url}`, obj);
};

export const deleteApi2 = <T, R>(
  url: string,
  obj?: T
): Promise<AxiosResponse<R>> => {
  return axios.delete<R>(`${baseURL2}${url}`, { data: obj });
};

export default {
  get,
  post,
  put,
  deleteApi,
  get2,
  post2,
  put2,
  deleteApi2,
};
