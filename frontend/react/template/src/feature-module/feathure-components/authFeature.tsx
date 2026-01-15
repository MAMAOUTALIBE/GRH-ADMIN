

import { Outlet, useLocation } from "react-router-dom";

const AuthFeature = () => {
  const location = useLocation()
  return (
   <div className={`main-wrapper  ${location.pathname==='/error-500' ? '' :'auth-bg'} position-relative overflow-hidden`}>
     <Outlet />
   </div>
  );
};

export default AuthFeature;
