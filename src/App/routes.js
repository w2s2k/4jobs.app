import HomeIcon from "@material-ui/icons/Home";
import { LandingPage } from "./containers";

const Landing = {
  title: "Landing",
  path: "/",
  exact: false,
  Icon: HomeIcon,
  Component: LandingPage,
  isNav: false
};

const ROUTES = [Landing];

export default ROUTES;
