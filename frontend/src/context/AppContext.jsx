import { useReducer } from "react";
import { createContext } from "react";

export const AppContext = createContext()

export const useAppReducer = (state, action)=>{
    switch(action.type){
        case 'SET_CONTEXT':
        return {...state, dataOne: action.payload}

        case 'CREATE_CONTEXT':
        return {dataOne: [action.payload, ...state.dataOne]}

        case 'DELETE_CONTEXT':
        return {...state, dataOne: state.dataOne.filter((d)=> d._id !== action.payload)}
        
        case 'EDIT_CONTEXT':
        return {...state, dataOne: [action.payload]}
        
        case 'SET_CONTEXT2':
        return {...state, dataTwo: action.payload}
        
        case 'CREATE_CONTEXT2':
        return {dataTwo: [action.payload, ...state.dataTwo]}
        case 'SET_CONTEXT3':
        return {...state, dataThree: action.payload}
        
        case 'CREATE_CONTEXT3':
        return {dataTwo: [action.payload, ...state.dataThree]}
        case 'SET_CONTEXT4':
        return {...state, dataFour: action.payload}
        
        case 'CREATE_CONTEXT4':
        return {dataTwo: [action.payload, ...state.dataFour]}
        case 'SET_CONTEXT5':
        return {...state, dataFive: action.payload}
        
        case 'CREATE_CONTEXT5':
        return {dataTwo: [action.payload, ...state.dataFive]}
        

        case 'DELETE_CONTEXT2':
        return {...state, dataTwo: state.dataTwo.filter((d)=> d._id !== action.payload)}

        case 'EDIT_CONTEXT2':
        return {...state, dataTwo: [action.payload]}

        case 'UPLOAD_CONTEXT':
        return {
            ...state,
            dataOne: state.dataOne
            ? state.dataOne.map((d) =>
                d._id === action.payload._id ? action.payload : d
                )
            : [action.payload],
        };


        default:
        return state
    }    
    
}

export const AppContextProvider = ({children})=>{
    const [state, dispatch] = useReducer(useAppReducer, {
        dataOne: [],
        dataTwo: [],
        dataThree: [],
        dataFour: [],
        dataFive: [],
    })

 console.log('AppContext state ', state);
    return(
        <AppContext.Provider value={{...state, dispatch}}>
            {children}
        </AppContext.Provider>
    )
}