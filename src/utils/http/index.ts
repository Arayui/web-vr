import Axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, CustomParamsSerializer } from "axios";
import { stringify } from 'qs';

const defaultConfig: AxiosRequestConfig = {
  timeout: 3000,
  paramsSerializer: stringify as CustomParamsSerializer
}

const service: AxiosInstance = Axios.create(defaultConfig);

service.interceptors.request.use(
  (config: AxiosRequestConfig): Promise<any> => Promise.resolve(config),
  (error) => Promise.reject(error)
)

service.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.status !== 200) {
      return Promise.reject(response.data?.message)
    }
    return response.data
  },
  (error) => Promise.reject(error)
)

export default service;