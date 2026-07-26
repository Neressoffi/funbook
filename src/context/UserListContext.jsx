import React, { createContext, useContext, useEffect, useState } from 'react';
import { requestBase } from '../utils/constants';

export const UserListContext = createContext(null);

export const UserListProvider = ({ children }) => {
  const [userList, setUserList] = useState(null);

  async function fetchUserData() {
    try {
      const response = await fetch(requestBase + '/users.json');
      setUserList(await response.json());
    } catch (error) {
      console.log('users fetch error', error.message);
      setUserList([]);
    }
  }

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <UserListContext.Provider value={{ userList }}>{children}</UserListContext.Provider>
  );
};


export const useUserList = () => {
  const context = useContext(UserListContext);
  return context?.userList ?? null;
};


export const findUser = (userList, id) =>
  userList?.find((user) => String(user.id) === String(id)) ?? null;
