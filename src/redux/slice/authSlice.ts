
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  user?: User | null;
  [key: string]: any;
}

export interface User {
  // 用户ID
  userId?: string;
  token?: string;
  userName?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  registerID?: string;
  // 1: 主管 0: 业代
  isLeader?: number;
  // 职级ID，28为总经理
  rankId?: number;
  // 业务类型
  business?: number;
  // 职务id 4-组长
  positionId?: number;
  // role?: string;
  // 操作引导记录
  operate?: {
    Main_home: number,
    [key: string]: any
  };
}

const initialState: AuthState = {
  token: null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthState: (state, action: PayloadAction<User|null>) => {
      const user = action.payload;
      // state.token = user?.token ?? null;
      user?.token && (state.token = user.token);
      if (user) {
        state.user = {
          ...state.user,
          ...user,
        };
      }else {
        state.token = null;
        state.user = null;
      }
    },
  },
});


interface GlobalState {
  // appNavite端配置
  appconfig?: any,
  // 后端配置
  remoteConfig?: {
    /**
     * 是否隐藏公务车，true/undefined 表示开启，false关闭
     */
    vehicle?: boolean;
  },
  // 是否签署协议
  agree_Protocol?: number,
  // 启动页存储
  Launch_Key?: string,
  [key: string]: any;
}
const initialStateGlobal: GlobalState = {};

const globalSlice = createSlice({
  name: 'global',
  initialState: initialStateGlobal,
  reducers: {
    setGlobalState: <T>(state: { [x: string]: T; }, action: PayloadAction<{ [key: string]: T }>) => {
      const object = action.payload;
      Object.keys(object).forEach((key) => {
        state[key] = object[key] as T;
      });
    },
  },
});

export const {
  setAuthState,
} = authSlice.actions;
export const {
  setGlobalState,
} = globalSlice.actions;
export  { authSlice, globalSlice };
