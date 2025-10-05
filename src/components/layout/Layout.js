import { Fragment } from "react";
import MainNavigation from "./MainNavigation";
import classes from "./Layout.module.css";
import { Outlet } from "react-router-dom";

const Layout = (props) => {
  return (
    <Fragment>
      <MainNavigation />
      <main className={classes.main}>
        <Outlet/>
      </main>
    </Fragment>
  );
};

export default Layout;
