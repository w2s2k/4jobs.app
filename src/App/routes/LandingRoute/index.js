import HomeIcon from "@material-ui/icons/Home";
import { LandingPage } from "../../containers";

const Landing = {
  title: "Landing",
  path: "/",
  exact: true,
  Icon: HomeIcon,
  Component: LandingPage,
  isNav: true,
  showAction: false
};

export default Landing;
