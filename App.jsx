import { NavigationContainer } from "@react-navigation/native";

import { useAuth } from "./src/wrappers/AuthContext";
import Consumer from './src/stacks/Consumer'
import Doctor from './src/stacks/Doctor'

import Login from './src/screens/auth/Login'

// import { 
//          ZegoUIKitPrebuiltCallWaitingPage,
//          ZegoUIKitPrebuiltCallInvitationButton,
//          ZegoCallInvitationManager } from 
//          '@zegocloud/zego-uikit-prebuilt-call-rn';
import { useEffect } from "react";

function AuthStack() {
  return <Login />;
}

export default function App() {
  const { user } = useAuth();

  // useEffect(() => {
  //   if (!user) return;

  //   if (user.user_type === "consumer") {
  //     ZegoCallInvitationManager.init(
  //       135457114,
  //       '655c7a225b8ce4ad23054c16c274c9fd8078b8d3fee3e6b9ea7f884e110bd78d',
  //       "user_cons",
  //       "Consumer"
  //     );
  //   } else if (user.user_type === "doctor") {
  //     ZegoCallInvitationManager.init(
  //       135457114,
  //       '655c7a225b8ce4ad23054c16c274c9fd8078b8d3fee3e6b9ea7f884e110bd78d',
  //       "user_doc",
  //       "Doctor"
  //     );
  //   }
  // }, [user]); 

  console.log(user)

  return (
    <NavigationContainer>
      {/* <ZegoUIKitPrebuiltCallWaitingPage /> */}
      {!user ? (<AuthStack />
      ) : user.user_type === "consumer" ? (<Consumer />
      ) : (<Doctor />
      )}
    </NavigationContainer>
  )
}