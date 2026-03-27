import { createReducer, on } from '@ngrx/store';
import { initialState } from './counter.state';
import { increment, decrement, reset } from './counter.actions';

export const counterReducer = createReducer(
  initialState,

  on(increment, state => ({
    ...state,
    count: state.count + 1
  })),

  //  Prevent negative 

  on(decrement, state => ({
    ...state,
    count: state.count > 0 ? state.count - 1 : 0
  })),

  on(reset, state => ({
    ...state,
    count: 0
  }))
);