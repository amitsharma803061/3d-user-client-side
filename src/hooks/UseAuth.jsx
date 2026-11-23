import { use } from "react";
import { AuthContext } from "../contexts/AuthContexts/AuthContexts";

const UseAuth = () => {
  const auhInfo = use(AuthContext);
  return auhInfo;
};

export default UseAuth;
