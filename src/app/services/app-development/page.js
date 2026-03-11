import React from "react";
import AppDevBanner from "../../_components/services/app-developement/Banner/AppDevBanner";
import TransformingIdeas from "../../_components/services/app-developement/TransformingIdeas/TransformingIdeas";
import MobileAppService from "../../_components/services/app-developement/MobileAppServices/MobileAppService";
import AppImages from "../../_components/services/app-developement/AppImages/AppImages";
import TechnoligesWeUse from "../../_components/services/web-developement/TechnoligesWeUse/TechnoligesWeUse";
import OurProces from "../../_components/services/app-developement/OurProces/OurProces";
const page = () => {
  return (
    <div> 
      <AppDevBanner />
      <TransformingIdeas />
      <MobileAppService />
      <AppImages />
      <TechnoligesWeUse />
      <OurProces />

    </div>
  );
};

export default page;
