import React, { Fragment } from "react";
import IconButton from "@material-ui/core/IconButton";
import Input from "@material-ui/core/Input";
import InputLabel from "@material-ui/core/InputLabel";
import InputAdornment from "@material-ui/core/InputAdornment";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import { FormControl, FormHelperText } from "@material-ui/core";


export default function PasswordAdornments({ name, value, label, error, helperText, onBlur, onChange,classes }) {
    
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const handleMouseDownPassword = event => {
        event.preventDefault();
    };

    return (
      <Fragment>
        <FormControl fullWidth className={classes.formControl} error={error}>
          <InputLabel htmlFor="standard-adornment-password">
            {label}
          </InputLabel>
          <Input
            id="standard-adornment-password"
            fullWidth
            className={classes.field}
            type={showPassword ? "text" : "password"}
            value={value}
            name={name}
            error={error}
            onBlur={onBlur}
            onChange={onChange}
            aria-describedby="component-error-text"
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            }
          />
          {helperText && <FormHelperText id="component-error-text">{helperText}</FormHelperText>}
        </FormControl>
      </Fragment>
    );
}
