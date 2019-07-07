import { makeStyles } from "@material-ui/core/styles";

export default img =>
  makeStyles({
    root: {
      height: "100%",
      backgroundImage: `url(${img})`,
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover"
    }
  })();
