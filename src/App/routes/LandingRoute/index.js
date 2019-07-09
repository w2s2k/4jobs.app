import HomeIcon from "@material-ui/icons/Home";
import { LandingPage } from "../../containers";
import SearchIcon from "@material-ui/icons/Search";

const Landing = {
    title: "Landing",
    path: "/",
    exact: true,
    Icon: HomeIcon,
    Component: LandingPage,
    isNav: true,
    showAction: false,
    actions: [{
        title: 'Open Search',
        Icon: SearchIcon,
        handler: (history) => history.push('/search')
    }]
};

export default Landing;