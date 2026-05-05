import {combineReducers} from '@reduxjs/toolkit';
import authReducer from './Reducers/AuthReducers';

const rootReducer = combineReducers({
  auth: authReducer,
});

export default rootReducer;
