import React from "react";
import { View } from "react-native";
// import { ZegoUIKitPrebuiltCall } from '@zegocloud/zego-uikit-prebuilt-call-rn';
// import ZegoUIKitPrebuiltCall, { ONE_ON_ONE_VIDEO_CALL_CONFIG } from '@zegocloud/zego-uikit-prebuilt-call-rn'
import ZegoUIKitPrebuiltLiveStreaming, { HOST_DEFAULT_CONFIG } from '@zegocloud/zego-uikit-prebuilt-live-streaming-rn'
import { useNavigation } from "@react-navigation/native";


export default function CallScreen({ route }) {
  const { userID, userName, callID } = route.params;
  const navigation=useNavigation()

  return (
    <View style={{ flex: 1 }}>
      {/* <ZegoUIKitPrebuiltCall */}
      <ZegoUIKitPrebuiltLiveStreaming
        appID={135457114}
        appSign={'655c7a225b8ce4ad23054c16c274c9fd8078b8d3fee3e6b9ea7f884e110bd78d'}
        userID={userID}                    
        userName={userName}
        liveID={callID}            
        // callID={callID}            
        // config={{
        //             ...ONE_ON_ONE_VIDEO_CALL_CONFIG,
        //             onOnlySelfInRoom: () => { props.navigation.navigate('AppointmentDetails') },
        //             onHangUp: () => { props.navigation.navigate('AppointmentDetails') },
        //         }}
        config={{
                    ...HOST_DEFAULT_CONFIG,
                    onLeaveLiveStreaming: () => {
                        // If you're using React Navigation 6, use the navigate method instead of popTo.
                        navigation.navigate('AppointmentDetails')
                    }
                }}
      />
    </View>
  );
}
