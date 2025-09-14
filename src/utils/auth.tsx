import { StorageKey, storage } from "./storage";

export const getToken = (): string | null => storage.getItem('accessToken');

export const setToken = (token: string): void => storage.setItem(StorageKey.ACCESS_TOKEN, token);

export const removeToken = () => {
  localStorage.removeItem(StorageKey.ACCESS_TOKEN);
  sessionStorage.removeItem(StorageKey.ACCESS_TOKEN);
};

export const isAuthenticated = (): boolean => {
  let token: string | null = '';
  try {
    token = storage.getItem(StorageKey.ACCESS_TOKEN);
  } catch (error) {
    console.log(error);
  }
  return !!token;
};