import { useSelector } from "@utils/context";
import { useEffect, useMemo } from "react";
import Guide from "./Guide";
import RootStack from "./RootStack";
import { AuthStack } from "../AuthPage/Screens";

/**
 * @description 启动界面控制
*/
const Enty = () => {
    
    const {token, userGuide} = useSelector((state: any) => state);
  
    useEffect(()=>{
      console.log('token', token)
    },[token])

    const Page = useMemo(() => {
      let Com = <Guide />
      if(userGuide) {
        Com = token ? <RootStack />: <AuthStack />;
      }
      return Com;
    },[token, userGuide])

    return (
      Page 
    )
}

export default Enty;