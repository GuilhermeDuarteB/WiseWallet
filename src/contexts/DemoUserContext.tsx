import {createContext, useState, useContext } from "react";
import type { DemoUser } from "../types/demoUser";

type DemoUserContextValue ={
    demoUser: DemoUser | null;
    setDemoUser: (user: DemoUser | null)=> void;
}

const DemoUserContext = createContext<DemoUserContextValue | undefined>(undefined);

export const DemoUserProvider = ({children,}:{
    children: React.ReactNode;
}) => {
    const [demoUser, setDemoUser] = useState<DemoUser | null> (null);


    
return(
    <DemoUserContext.Provider
    value={{demoUser,setDemoUser}}
    >
        {children}
    </DemoUserContext.Provider>
)
}

export function useDemoUser (){
    const context = useContext(DemoUserContext)

    // falta o provider
    if (context === undefined){
        throw new Error ("deve ser usado dentro do DMP")
    }

    return context
}
