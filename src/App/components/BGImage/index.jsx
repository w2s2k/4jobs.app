import React from "react";
import useStyles from "./styles";

export default props => {
  const { children, img } = props;

  const { root } = useStyles(img);
  return (
    <div className={root}>{children ? React.cloneElement(children) : ""}</div>
  );
};
