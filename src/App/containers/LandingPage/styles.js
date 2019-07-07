import { makeStyles } from "@material-ui/core/styles";

export default makeStyles({
  title: {},
  subtitle: {},
  logo: {
    fontSize: "20px"
  },
  workersImg: {
    width: "100vh",
    position: "absolute",
    bottom: 0
  },
  centerContent: {
    textAlign: "center",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translateX(-50%) translateY(-50%)",
    zIndex: "9999"
  }
});
