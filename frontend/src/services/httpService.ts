import axios from "axios";
import type { AxiosResponse } from "axios";

const baseURL: string = "http://localhost:5000/api";




export const get = <R>(url: string): Promise<AxiosResponse<R>> => {
  return axios.get<R>(`${baseURL}${url}`);
};

export const post = <T, R>(url: string, obj: T, headers: object): Promise<AxiosResponse<R>> => {
  console.log(url, obj,  headers, )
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


export default {
  get,
  post,
  put,
  deleteApi
};
