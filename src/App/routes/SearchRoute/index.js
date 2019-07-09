import SearchIcon from "@material-ui/icons/Search";
import CloseIcon from "@material-ui/icons/Close";
import { SearchPage } from "../../containers";

const Search = {
    title: "Search",
    path: "/search",
    exact: false,
    Icon: SearchIcon,
    Component: SearchPage,
    isNav: true,
    actions: [{
        title: 'Close Page',
        Icon: CloseIcon,
        handler: (history) => history.push('/')
    }]
};

export default Search;